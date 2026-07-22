from datetime import datetime, date
from typing import List, Optional
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib.units import inch
import pandas as pd
from io import BytesIO
from app.models.attendance import Attendance
from app.models.student import Student
from app.models.class_model import Class
from app.models.user import User


class ReportService:
    @staticmethod
    async def generate_attendance_pdf(
        student_id: Optional[str] = None,
        class_id: Optional[str] = None,
        start_date: Optional[date] = None,
        end_date: Optional[date] = None
    ) -> BytesIO:
        """Generate PDF attendance report"""
        buffer = BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=letter)
        story = []
        styles = getSampleStyleSheet()
        
        # Title
        title = Paragraph("Attendance Report", styles['Title'])
        story.append(title)
        story.append(Spacer(1, 0.2*inch))
        
        # Get attendance data
        query = Attendance.find()
        
        if student_id:
            query = query.find(Attendance.student_id == student_id)
        if class_id:
            query = query.find(Attendance.class_id == class_id)
        if start_date:
            start_datetime = datetime.combine(start_date, datetime.min.time())
            query = query.find(Attendance.attendance_date >= start_datetime)
        if end_date:
            end_datetime = datetime.combine(end_date, datetime.max.time())
            query = query.find(Attendance.attendance_date <= end_datetime)
        
        attendances = await query.sort(-Attendance.attendance_date).to_list()
        
        if not attendances:
            story.append(Paragraph("No attendance records found.", styles['Normal']))
            doc.build(story)
            buffer.seek(0)
            return buffer
        
        # Prepare data
        data = [['Date', 'Student', 'Class', 'Status', 'Method', 'Confidence']]
        
        for att in attendances:
            student = await Student.get(att.student_id)
            student_name = "Unknown"
            if student:
                user = await User.get(student.user_id)
                if user:
                    student_name = user.full_name
            
            class_ = await Class.get(att.class_id)
            class_name = class_.name if class_ else "Unknown"
            status = "Present" if att.is_present else "Absent"
            confidence = f"{att.confidence_score:.2f}" if att.confidence_score else "N/A"
            
            data.append([
                att.attendance_date.strftime("%Y-%m-%d %H:%M"),
                student_name,
                class_name,
                status,
                att.method,
                confidence
            ])
        
        # Create table
        table = Table(data)
        table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.grey),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, 0), 12),
            ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
            ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
            ('GRID', (0, 0), (-1, -1), 1, colors.black)
        ]))
        
        story.append(table)
        doc.build(story)
        buffer.seek(0)
        return buffer
    
    @staticmethod
    async def generate_attendance_excel(
        student_id: Optional[str] = None,
        class_id: Optional[str] = None,
        start_date: Optional[date] = None,
        end_date: Optional[date] = None
    ) -> BytesIO:
        """Generate Excel attendance report"""
        # Get attendance data
        all_attendances = await Attendance.find_all().to_list()
        attendances = all_attendances
        
        if student_id:
            attendances = [a for a in attendances if a.student_id == student_id]
        if class_id:
            attendances = [a for a in attendances if a.class_id == class_id]
        if start_date:
            start_datetime = datetime.combine(start_date, datetime.min.time())
            attendances = [a for a in attendances if a.attendance_date >= start_datetime]
        if end_date:
            end_datetime = datetime.combine(end_date, datetime.max.time())
            attendances = [a for a in attendances if a.attendance_date <= end_datetime]
        
        attendances.sort(key=lambda x: x.attendance_date, reverse=True)
        
        # Prepare data
        data = []
        for att in attendances:
            student = await Student.get(att.student_id)
            student_name = "Unknown"
            if student:
                user = await User.get(student.user_id)
                if user:
                    student_name = user.full_name
            
            class_ = await Class.get(att.class_id)
            class_name = class_.name if class_ else "Unknown"
            data.append({
                'Date': att.attendance_date.strftime("%Y-%m-%d %H:%M"),
                'Student': student_name,
                'Class': class_name,
                'Status': "Present" if att.is_present else "Absent",
                'Method': att.method,
                'Confidence': att.confidence_score if att.confidence_score else None
            })
        
        # Create DataFrame
        df = pd.DataFrame(data)
        
        # Write to Excel
        buffer = BytesIO()
        with pd.ExcelWriter(buffer, engine='openpyxl') as writer:
            df.to_excel(writer, index=False, sheet_name='Attendance')
        buffer.seek(0)
        return buffer
