// import React, { useState, useEffect } from 'react'
// import { useAuth } from '../context/AuthContext'
// import { useTheme } from '../context/ThemeContext'
// import api from '../services/api'

// function AdminDashboard() {
//   const { user, logout } = useAuth()
//   const { darkMode, toggleDarkMode } = useTheme()
//   const [students, setStudents] = useState([])
//   const [classes, setClasses] = useState([])
//   const [teachers, setTeachers] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [showAddStudent, setShowAddStudent] = useState(false)
//   const [showAddClass, setShowAddClass] = useState(false)
//   const [showAddTeacher, setShowAddTeacher] = useState(false)
//   const [showEnrollStudent, setShowEnrollStudent] = useState(false)
//   const [selectedClassForEnroll, setSelectedClassForEnroll] = useState('')
//   const [selectedStudentForEnroll, setSelectedStudentForEnroll] = useState('')

//   useEffect(() => {
//     loadData()
//   }, [])

//   const loadData = async () => {
//     try {
//       const [studentsRes, classesRes, teachersRes] = await Promise.all([
//         api.get('/api/students'),
//         api.get('/api/classes'),
//         api.get('/api/teachers')
//       ])
//       setStudents(studentsRes.data || [])
//       setClasses(classesRes.data || [])
//       setTeachers(teachersRes.data || [])
//       console.log('Loaded classes:', classesRes.data)
//       console.log('Loaded teachers:', teachersRes.data)
//     } catch (error) {
//       console.error('Error loading data:', error)
//       console.error('Error details:', error.response?.data)
//       // Set empty arrays on error to prevent undefined issues
//       setStudents([])
//       setClasses([])
//       setTeachers([])
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleAddStudent = async (e) => {
//     e.preventDefault()
//     const formData = new FormData(e.target)
//     const data = {
//       email: formData.get('email'),
//       username: formData.get('username'),
//       password: formData.get('password'),
//       full_name: formData.get('full_name'),
//       student_id: formData.get('student_id'),
//       phone_number: formData.get('phone_number'),
//       address: formData.get('address'),
//       role: 'student'
//     }

//     try {
//       await api.post('/api/students', data)
//       alert('Student added successfully!')
//       setShowAddStudent(false)
//       e.target.reset()
//       loadData()
//     } catch (error) {
//       alert(error.response?.data?.detail || 'Failed to add student')
//     }
//   }

//   const handleAddTeacher = async (e) => {
//     e.preventDefault()
//     const formData = new FormData(e.target)
//     const data = {
//       email: formData.get('email'),
//       username: formData.get('username'),
//       password: formData.get('password'),
//       full_name: formData.get('full_name'),
//       teacher_id: formData.get('teacher_id'),
//       department: formData.get('department'),
//       phone_number: formData.get('phone_number')
//     }

//     try {
//       await api.post('/api/teachers', data)
//       alert('Teacher added successfully!')
//       setShowAddTeacher(false)
//       e.target.reset()
//       loadData()
//     } catch (error) {
//       alert(error.response?.data?.detail || 'Failed to add teacher')
//     }
//   }

//   const handleAddClass = async (e) => {
//     e.preventDefault()
//     const formData = new FormData(e.target)
//     const data = {
//       name: formData.get('name'),
//       code: formData.get('code'),
//       description: formData.get('description'),
//       teacher_id: formData.get('teacher_id')
//     }

//     try {
//       await api.post('/api/classes', data)
//       alert('Class added successfully!')
//       setShowAddClass(false)
//       e.target.reset()
//       loadData()
//     } catch (error) {
//       alert(error.response?.data?.detail || 'Failed to add class')
//     }
//   }

//   const handleEnrollStudent = async () => {
//     if (!selectedClassForEnroll || !selectedStudentForEnroll) {
//       alert('Please select both class and student')
//       return
//     }

//     try {
//       await api.post(`/api/classes/${selectedClassForEnroll}/enroll/${selectedStudentForEnroll}`)
//       alert('Student enrolled successfully!')
//       setShowEnrollStudent(false)
//       setSelectedClassForEnroll('')
//       setSelectedStudentForEnroll('')
//       loadData()
//     } catch (error) {
//       alert(error.response?.data?.detail || 'Failed to enroll student')
//     }
//   }

//   const handleCheckLowAttendance = async () => {
//     try {
//       const response = await api.post('/api/alerts/check-low-attendance')
//       alert(`Checked attendance. ${response.data.alerts_count} alerts sent.`)
//     } catch (error) {
//       alert('Error checking attendance')
//     }
//   }

//   if (loading) {
//     return (
//       <div className={`flex items-center justify-center min-h-screen ${
//         darkMode ? 'bg-gray-900' : 'bg-gray-100'
//       }`}>
//         <div className={`text-xl ${darkMode ? 'text-white' : 'text-gray-800'}`}>Loading...</div>
//       </div>
//     )
//   }

//   return (
//     <div className={`min-h-screen transition-colors duration-300 ${
//       darkMode 
//         ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
//         : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
//     }`}>
//       {/* Modern Navigation */}
//       <nav className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-md shadow-xl sticky top-0 z-50`}>
//         <div className="container mx-auto px-6 py-4">
//           <div className="flex justify-between items-center">
//             <div className="flex items-center space-x-3">
//               <div className={`p-2 rounded-lg ${darkMode ? 'bg-indigo-600' : 'bg-gradient-to-br from-indigo-500 to-purple-600'}`}>
//                 <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
//                 </svg>
//               </div>
//               <div>
//                 <h1 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
//                   FaceGuard AI
//                 </h1>
//                 <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Admin Dashboard</p>
//               </div>
//             </div>
//             <div className="flex items-center gap-4">
//               <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
//                 Welcome, <span className="font-semibold">{user?.full_name}</span>
//               </span>
//               <button
//                 onClick={toggleDarkMode}
//                 className={`p-2 rounded-lg transition-all duration-200 ${
//                   darkMode 
//                     ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' 
//                     : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//                 }`}
//               >
//                 {darkMode ? (
//                   <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                     <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
//                   </svg>
//                 ) : (
//                   <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                     <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
//                   </svg>
//                 )}
//               </button>
//               <button
//                 onClick={logout}
//                 className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 transition-all transform hover:scale-105 shadow-lg"
//               >
//                 Logout
//               </button>
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <div className={`${darkMode ? 'bg-gray-800/50' : 'bg-white/50'} backdrop-blur-sm py-12 mb-8`}>
//         <div className="container mx-auto px-6">
//           <h2 className={`text-4xl font-bold mb-2 bg-gradient-to-r ${
//             darkMode 
//               ? 'from-indigo-400 via-purple-400 to-pink-400' 
//               : 'from-indigo-600 via-purple-600 to-pink-600'
//           } bg-clip-text text-transparent`}>
//             Dashboard Overview
//           </h2>
//           <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//             Manage students, classes, and attendance with ease
//           </p>
//         </div>
//       </div>

//       <div className="container mx-auto px-6 pb-12">
//         {/* Stats Cards with Gradients */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//           <div className={`relative overflow-hidden rounded-2xl shadow-2xl transition-all duration-300 transform hover:scale-105 ${
//             darkMode ? 'bg-gradient-to-br from-blue-900/80 to-blue-800/80' : 'bg-gradient-to-br from-blue-500 to-blue-600'
//           }`}>
//             <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
//             <div className="relative p-6 text-white">
//               <div className="flex items-center justify-between mb-4">
//                 <h3 className="text-lg font-semibold opacity-90">Students</h3>
//                 <div className="text-3xl">👥</div>
//               </div>
//               <p className="text-4xl font-bold">{students.length}</p>
//               <p className="text-sm opacity-75 mt-2">Total registered</p>
//             </div>
//           </div>
          
//           <div className={`relative overflow-hidden rounded-2xl shadow-2xl transition-all duration-300 transform hover:scale-105 ${
//             darkMode ? 'bg-gradient-to-br from-green-900/80 to-green-800/80' : 'bg-gradient-to-br from-green-500 to-green-600'
//           }`}>
//             <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
//             <div className="relative p-6 text-white">
//               <div className="flex items-center justify-between mb-4">
//                 <h3 className="text-lg font-semibold opacity-90">Classes</h3>
//                 <div className="text-3xl">📚</div>
//               </div>
//               <p className="text-4xl font-bold">{classes.length}</p>
//               <p className="text-sm opacity-75 mt-2">Active classes</p>
//             </div>
//           </div>
          
//           <div className={`relative overflow-hidden rounded-2xl shadow-2xl transition-all duration-300 transform hover:scale-105 ${
//             darkMode ? 'bg-gradient-to-br from-purple-900/80 to-purple-800/80' : 'bg-gradient-to-br from-purple-500 to-purple-600'
//           }`}>
//             <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
//             <div className="relative p-6 text-white">
//               <div className="flex items-center justify-between mb-4">
//                 <h3 className="text-lg font-semibold opacity-90">Active</h3>
//                 <div className="text-3xl">✅</div>
//               </div>
//               <p className="text-4xl font-bold">{classes.filter(c => c.is_active).length}</p>
//               <p className="text-sm opacity-75 mt-2">Currently active</p>
//             </div>
//           </div>
//         </div>

//         {/* Quick Actions with Modern Design */}
//         <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-8 rounded-2xl shadow-2xl mb-8 border ${
//           darkMode ? 'border-gray-700' : 'border-gray-200'
//         }`}>
//           <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${
//             darkMode 
//               ? 'from-indigo-400 to-purple-400' 
//               : 'from-indigo-600 to-purple-600'
//           } bg-clip-text text-transparent`}>
//             Quick Actions
//           </h3>
//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
//             <button
//               onClick={() => setShowAddStudent(true)}
//               className="px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-105 shadow-lg font-semibold"
//             >
//               <div className="text-2xl mb-2">➕</div>
//               Add Student
//             </button>
//             <button
//               onClick={() => setShowAddTeacher(true)}
//               className="px-6 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl hover:from-indigo-700 hover:to-indigo-800 transition-all transform hover:scale-105 shadow-lg font-semibold"
//             >
//               <div className="text-2xl mb-2">👨‍🏫</div>
//               Add Teacher
//             </button>
//             <button
//               onClick={() => setShowAddClass(true)}
//               className="px-6 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all transform hover:scale-105 shadow-lg font-semibold"
//             >
//               <div className="text-2xl mb-2">📖</div>
//               Add Class
//             </button>
//             <button
//               onClick={() => setShowEnrollStudent(true)}
//               className="px-6 py-4 bg-gradient-to-r from-yellow-600 to-yellow-700 text-white rounded-xl hover:from-yellow-700 hover:to-yellow-800 transition-all transform hover:scale-105 shadow-lg font-semibold"
//             >
//               <div className="text-2xl mb-2">📝</div>
//               Enroll Student
//             </button>
//             <button
//               onClick={handleCheckLowAttendance}
//               className="px-6 py-4 bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-xl hover:from-orange-700 hover:to-orange-800 transition-all transform hover:scale-105 shadow-lg font-semibold"
//             >
//               <div className="text-2xl mb-2">🔔</div>
//               Check Attendance
//             </button>
//           </div>
//         </div>

//         {/* Add Student Modal */}
//         {showAddStudent && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//             <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-8 rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl`}>
//               <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Add Student</h2>
//               <form onSubmit={handleAddStudent}>
//                 <div className="space-y-4">
//                   <input name="full_name" placeholder="Full Name *" required className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} />
//                   <input name="email" type="email" placeholder="Email *" required className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} />
//                   <input name="username" placeholder="Username *" required className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} />
//                   <input name="password" type="password" placeholder="Password *" required className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} />
//                   <input name="student_id" placeholder="Student ID *" required className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} />
//                   <input name="phone_number" placeholder="Phone Number" className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} />
//                   <input name="address" placeholder="Address" className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} />
//                 </div>
//                 <div className="mt-4 flex gap-2">
//                   <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Add</button>
//                   <button type="button" onClick={() => setShowAddStudent(false)} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         )}

//         {/* Add Teacher Modal */}
//         {showAddTeacher && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//             <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-8 rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl`}>
//               <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Add Teacher</h2>
//               <form onSubmit={handleAddTeacher}>
//                 <div className="space-y-4">
//                   <input name="full_name" placeholder="Full Name *" required className="w-full px-3 py-2 border rounded" />
//                   <input name="email" type="email" placeholder="Email *" required className="w-full px-3 py-2 border rounded" />
//                   <input name="username" placeholder="Username *" required className="w-full px-3 py-2 border rounded" />
//                   <input name="password" type="password" placeholder="Password *" required className="w-full px-3 py-2 border rounded" />
//                   <input name="teacher_id" placeholder="Teacher ID *" required className="w-full px-3 py-2 border rounded" />
//                   <input name="department" placeholder="Department" className="w-full px-3 py-2 border rounded" />
//                   <input name="phone_number" placeholder="Phone Number" className="w-full px-3 py-2 border rounded" />
//                 </div>
//                 <div className="mt-4 flex gap-2">
//                   <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Add</button>
//                   <button type="button" onClick={() => setShowAddTeacher(false)} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         )}

//         {/* Add Class Modal */}
//         {showAddClass && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//             <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-8 rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl`}>
//               <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Add Class</h2>
//               <form onSubmit={handleAddClass}>
//                 <div className="space-y-4">
//                   <input name="name" placeholder="Class Name *" required className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} />
//                   <input name="code" placeholder="Class Code *" required className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} />
//                   <textarea name="description" placeholder="Description" className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} rows="3"></textarea>
//                   <div>
//                     <label className={`block mb-2 text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Select Teacher *</label>
//                     <select name="teacher_id" required className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}>
//                       <option value="">Select a teacher</option>
//                       {teachers.map((teacher) => (
//                         <option key={teacher.id} value={teacher.teacher_id}>
//                           {teacher.teacher_id} {teacher.department ? `(${teacher.department})` : ''}
//                         </option>
//                       ))}
//                     </select>
//                     {teachers.length === 0 && (
//                       <p className={`text-xs mt-1 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>
//                         ⚠️ No teachers available. Create a teacher first.
//                       </p>
//                     )}
//                   </div>
//                 </div>
//                 <div className="mt-4 flex gap-2">
//                   <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">Add</button>
//                   <button type="button" onClick={() => setShowAddClass(false)} className={`px-4 py-2 rounded-lg transition ${darkMode ? 'bg-gray-600 text-white hover:bg-gray-700' : 'bg-gray-300 hover:bg-gray-400'}`}>Cancel</button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         )}

//         {/* Enroll Student Modal */}
//         {showEnrollStudent && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//             <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-8 rounded-xl max-w-md w-full shadow-2xl`}>
//               <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Enroll Student in Class</h2>
//               <div className="space-y-4">
//                 <div>
//                   <label className={`block mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Select Class</label>
//                   <select
//                     value={selectedClassForEnroll}
//                     onChange={(e) => setSelectedClassForEnroll(e.target.value)}
//                     className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
//                   >
//                     <option value="">Select a class</option>
//                     {classes.map((cls) => (
//                       <option key={cls.id} value={cls.id}>{cls.name} ({cls.code})</option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className={`block mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Select Student</label>
//                   <select
//                     value={selectedStudentForEnroll}
//                     onChange={(e) => setSelectedStudentForEnroll(e.target.value)}
//                     className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
//                   >
//                     <option value="">Select a student</option>
//                     {students.map((student) => (
//                       <option key={student.id} value={student.id}>{student.student_id}</option>
//                     ))}
//                   </select>
//                 </div>
//               </div>
//               <div className="mt-4 flex gap-2">
//                 <button onClick={handleEnrollStudent} className="px-4 py-2 bg-yellow-600 text-white rounded">Enroll</button>
//                 <button onClick={() => setShowEnrollStudent(false)} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Lists Section with Modern Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-6 rounded-2xl shadow-2xl border ${
//             darkMode ? 'border-gray-700' : 'border-gray-200'
//           }`}>
//             <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${
//               darkMode 
//                 ? 'from-blue-400 to-cyan-400' 
//                 : 'from-blue-600 to-cyan-600'
//             } bg-clip-text text-transparent`}>Students List</h3>
//             <div className="space-y-2 max-h-96 overflow-y-auto">
//               {students.length === 0 ? (
//                 <p className={darkMode ? 'text-gray-500' : 'text-gray-500'}>No students yet</p>
//               ) : (
//                 students.map((student) => (
//                   <div key={student.id} className={`p-4 border rounded-xl hover:shadow-lg transition-all transform hover:scale-[1.02] ${
//                     darkMode 
//                       ? 'bg-gradient-to-r from-gray-700/50 to-gray-800/50 border-gray-600 hover:border-blue-500' 
//                       : 'bg-gradient-to-r from-blue-50 to-indigo-50 border-gray-200 hover:border-blue-300'
//                   }`}>
//                     <p className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-800'}`}>{student.student_id}</p>
//                     <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>User ID: {student.user_id}</p>
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>

//           <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-6 rounded-2xl shadow-2xl border ${
//             darkMode ? 'border-gray-700' : 'border-gray-200'
//           }`}>
//             <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${
//               darkMode 
//                 ? 'from-green-400 to-emerald-400' 
//                 : 'from-green-600 to-emerald-600'
//             } bg-clip-text text-transparent`}>Classes List</h3>
//             <div className="space-y-2 max-h-96 overflow-y-auto">
//               {classes.length === 0 ? (
//                 <p className={darkMode ? 'text-gray-500' : 'text-gray-500'}>No classes yet</p>
//               ) : (
//                 classes.map((cls) => (
//                   <div key={cls.id} className={`p-4 border rounded-xl hover:shadow-lg transition-all transform hover:scale-[1.02] ${
//                     darkMode 
//                       ? 'bg-gradient-to-r from-gray-700/50 to-gray-800/50 border-gray-600 hover:border-green-500' 
//                       : 'bg-gradient-to-r from-green-50 to-emerald-50 border-gray-200 hover:border-green-300'
//                   }`}>
//                     <p className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-800'}`}>{cls.name}</p>
//                     <p className={`text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{cls.code}</p>
//                     <p className={`text-xs mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{cls.description || 'No description'}</p>
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default AdminDashboard







import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import api from '../services/api'

function AdminDashboard() {
  const { user, logout } = useAuth()
  const { darkMode, toggleDarkMode } = useTheme()
  const [students, setStudents] = useState([])
  const [classes, setClasses] = useState([])
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddStudent, setShowAddStudent] = useState(false)
  const [showAddClass, setShowAddClass] = useState(false)
  const [showAddTeacher, setShowAddTeacher] = useState(false)
  const [showEnrollStudent, setShowEnrollStudent] = useState(false)
  const [selectedClassForEnroll, setSelectedClassForEnroll] = useState('')
  const [selectedStudentForEnroll, setSelectedStudentForEnroll] = useState('')

  // Search states
  const [studentSearch, setStudentSearch] = useState('')
  const [classSearch, setClassSearch] = useState('')
  const [teacherSearch, setTeacherSearch] = useState('')

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [studentsRes, classesRes, teachersRes] = await Promise.all([
        api.get('/api/students'),
        api.get('/api/classes'),
        api.get('/api/teachers')
      ])
      setStudents(studentsRes.data || [])
      setClasses(classesRes.data || [])
      setTeachers(teachersRes.data || [])
      console.log('Loaded classes:', classesRes.data)
      console.log('Loaded teachers:', teachersRes.data)
    } catch (error) {
      console.error('Error loading data:', error)
      console.error('Error details:', error.response?.data)
      setStudents([])
      setClasses([])
      setTeachers([])
    } finally {
      setLoading(false)
    }
  }

  const handleAddStudent = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const data = {
      email: formData.get('email'),
      username: formData.get('username'),
      password: formData.get('password'),
      full_name: formData.get('full_name'),
      student_id: formData.get('student_id'),
      phone_number: formData.get('phone_number'),
      address: formData.get('address'),
      role: 'student'
    }

    try {
      await api.post('/api/students', data)
      alert('Student added successfully!')
      setShowAddStudent(false)
      e.target.reset()
      loadData()
    } catch (error) {
      alert(error.response?.data?.detail || 'Failed to add student')
    }
  }

  const handleAddTeacher = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const data = {
      email: formData.get('email'),
      username: formData.get('username'),
      password: formData.get('password'),
      full_name: formData.get('full_name'),
      teacher_id: formData.get('teacher_id'),
      department: formData.get('department'),
      phone_number: formData.get('phone_number')
    }

    try {
      await api.post('/api/teachers', data)
      alert('Teacher added successfully!')
      setShowAddTeacher(false)
      e.target.reset()
      loadData()
    } catch (error) {
      alert(error.response?.data?.detail || 'Failed to add teacher')
    }
  }

  const handleAddClass = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const data = {
      name: formData.get('name'),
      code: formData.get('code'),
      description: formData.get('description'),
      teacher_id: formData.get('teacher_id')
    }

    try {
      await api.post('/api/classes', data)
      alert('Class added successfully!')
      setShowAddClass(false)
      e.target.reset()
      loadData()
    } catch (error) {
      alert(error.response?.data?.detail || 'Failed to add class')
    }
  }

  const handleEnrollStudent = async () => {
    if (!selectedClassForEnroll || !selectedStudentForEnroll) {
      alert('Please select both class and student')
      return
    }

    try {
      await api.post(`/api/classes/${selectedClassForEnroll}/enroll/${selectedStudentForEnroll}`)
      alert('Student enrolled successfully!')
      setShowEnrollStudent(false)
      setSelectedClassForEnroll('')
      setSelectedStudentForEnroll('')
      loadData()
    } catch (error) {
      alert(error.response?.data?.detail || 'Failed to enroll student')
    }
  }

  const handleCheckLowAttendance = async () => {
    try {
      const response = await api.post('/api/alerts/check-low-attendance')
      alert(`Checked attendance. ${response.data.alerts_count} alerts sent.`)
    } catch (error) {
      alert('Error checking attendance')
    }
  }

  if (loading) {
    return (
      <div className={`flex items-center justify-center min-h-screen ${
        darkMode ? 'bg-gray-900' : 'bg-gray-100'
      }`}>
        <div className={`text-xl ${darkMode ? 'text-white' : 'text-gray-800'}`}>Loading...</div>
      </div>
    )
  }

  // Filtered lists
  const filteredStudents = students.filter(student =>
    (student.student_id || '').toString().toLowerCase().includes(studentSearch.toLowerCase())
  )

  const filteredClasses = classes.filter(cls =>
    (cls.name || '').toLowerCase().includes(classSearch.toLowerCase()) ||
    (cls.code || '').toLowerCase().includes(classSearch.toLowerCase())
  )

  const filteredTeachers = teachers.filter(teacher =>
    (teacher.teacher_id || '').toString().toLowerCase().includes(teacherSearch.toLowerCase()) ||
    (teacher.full_name || '').toLowerCase().includes(teacherSearch.toLowerCase()) ||
    (teacher.department || '').toLowerCase().includes(teacherSearch.toLowerCase())
  )

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
        : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
    }`}>
      {/* Modern Navigation */}
      <nav className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-md shadow-xl sticky top-0 z-50`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${darkMode ? 'bg-indigo-600' : 'bg-gradient-to-br from-indigo-500 to-purple-600'}`}>
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <h1 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  FaceGuard AI
                </h1>
                <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Admin Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Welcome, <span className="font-semibold">{user?.full_name}</span>
              </span>
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  darkMode 
                    ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {darkMode ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </button>
              <button
                onClick={logout}
                className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 transition-all transform hover:scale-105 shadow-lg"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className={`${darkMode ? 'bg-gray-800/50' : 'bg-white/50'} backdrop-blur-sm py-12 mb-8`}>
        <div className="container mx-auto px-6">
          <h2 className={`text-4xl font-bold mb-2 bg-gradient-to-r ${
            darkMode 
              ? 'from-indigo-400 via-purple-400 to-pink-400' 
              : 'from-indigo-600 via-purple-600 to-pink-600'
          } bg-clip-text text-transparent`}>
            Dashboard Overview
          </h2>
          <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Manage students, classes, and attendance with ease
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 pb-12">
        {/* Stats Cards with Gradients */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className={`relative overflow-hidden rounded-2xl shadow-2xl transition-all duration-300 transform hover:scale-105 ${
            darkMode ? 'bg-gradient-to-br from-blue-900/80 to-blue-800/80' : 'bg-gradient-to-br from-blue-500 to-blue-600'
          }`}>
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
            <div className="relative p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold opacity-90">Students</h3>
                <div className="text-3xl">👥</div>
              </div>
              <p className="text-4xl font-bold">{students.length}</p>
              <p className="text-sm opacity-75 mt-2">Total registered</p>
            </div>
          </div>
          
          <div className={`relative overflow-hidden rounded-2xl shadow-2xl transition-all duration-300 transform hover:scale-105 ${
            darkMode ? 'bg-gradient-to-br from-green-900/80 to-green-800/80' : 'bg-gradient-to-br from-green-500 to-green-600'
          }`}>
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
            <div className="relative p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold opacity-90">Classes</h3>
                <div className="text-3xl">📚</div>
              </div>
              <p className="text-4xl font-bold">{classes.length}</p>
              <p className="text-sm opacity-75 mt-2">Active classes</p>
            </div>
          </div>
          
          <div className={`relative overflow-hidden rounded-2xl shadow-2xl transition-all duration-300 transform hover:scale-105 ${
            darkMode ? 'bg-gradient-to-br from-purple-900/80 to-purple-800/80' : 'bg-gradient-to-br from-purple-500 to-purple-600'
          }`}>
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
            <div className="relative p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold opacity-90">Active</h3>
                <div className="text-3xl">✅</div>
              </div>
              <p className="text-4xl font-bold">{classes.filter(c => c.is_active).length}</p>
              <p className="text-sm opacity-75 mt-2">Currently active</p>
            </div>
          </div>
        </div>

        {/* Quick Actions with Modern Design */}
        <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-8 rounded-2xl shadow-2xl mb-8 border ${
          darkMode ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${
            darkMode 
              ? 'from-indigo-400 to-purple-400' 
              : 'from-indigo-600 to-purple-600'
          } bg-clip-text text-transparent`}>
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <button
              onClick={() => setShowAddStudent(true)}
              className="px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-105 shadow-lg font-semibold"
            >
              <div className="text-2xl mb-2">➕</div>
              Add Student
            </button>
            <button
              onClick={() => setShowAddTeacher(true)}
              className="px-6 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl hover:from-indigo-700 hover:to-indigo-800 transition-all transform hover:scale-105 shadow-lg font-semibold"
            >
              <div className="text-2xl mb-2">👨‍🏫</div>
              Add Teacher
            </button>
            <button
              onClick={() => setShowAddClass(true)}
              className="px-6 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all transform hover:scale-105 shadow-lg font-semibold"
            >
              <div className="text-2xl mb-2">📖</div>
              Add Class
            </button>
            <button
              onClick={() => setShowEnrollStudent(true)}
              className="px-6 py-4 bg-gradient-to-r from-yellow-600 to-yellow-700 text-white rounded-xl hover:from-yellow-700 hover:to-yellow-800 transition-all transform hover:scale-105 shadow-lg font-semibold"
            >
              <div className="text-2xl mb-2">📝</div>
              Enroll Student
            </button>
            <button
              onClick={handleCheckLowAttendance}
              className="px-6 py-4 bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-xl hover:from-orange-700 hover:to-orange-800 transition-all transform hover:scale-105 shadow-lg font-semibold"
            >
              <div className="text-2xl mb-2">🔔</div>
              Check Attendance
            </button>
          </div>
        </div>

        {/* Add Student Modal */}
        {showAddStudent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-8 rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl`}>
              <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Add Student</h2>
              <form onSubmit={handleAddStudent}>
                <div className="space-y-4">
                  <input name="full_name" placeholder="Full Name *" required className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} />
                  <input name="email" type="email" placeholder="Email *" required className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} />
                  <input name="username" placeholder="Username *" required className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} />
                  <input name="password" type="password" placeholder="Password *" required className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} />
                  <input name="student_id" placeholder="Student ID *" required className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} />
                  <input name="phone_number" placeholder="Phone Number" className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} />
                  <input name="address" placeholder="Address" className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} />
                </div>
                <div className="mt-4 flex gap-2">
                  <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Add</button>
                  <button type="button" onClick={() => setShowAddStudent(false)} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Add Teacher Modal */}
        {showAddTeacher && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-8 rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl`}>
              <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Add Teacher</h2>
              <form onSubmit={handleAddTeacher}>
                <div className="space-y-4">
                  <input name="full_name" placeholder="Full Name *" required className="w-full px-3 py-2 border rounded" />
                  <input name="email" type="email" placeholder="Email *" required className="w-full px-3 py-2 border rounded" />
                  <input name="username" placeholder="Username *" required className="w-full px-3 py-2 border rounded" />
                  <input name="password" type="password" placeholder="Password *" required className="w-full px-3 py-2 border rounded" />
                  <input name="teacher_id" placeholder="Teacher ID *" required className="w-full px-3 py-2 border rounded" />
                  <input name="department" placeholder="Department" className="w-full px-3 py-2 border rounded" />
                  <input name="phone_number" placeholder="Phone Number" className="w-full px-3 py-2 border rounded" />
                </div>
                <div className="mt-4 flex gap-2">
                  <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Add</button>
                  <button type="button" onClick={() => setShowAddTeacher(false)} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Add Class Modal */}
        {showAddClass && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-8 rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl`}>
              <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Add Class</h2>
              <form onSubmit={handleAddClass}>
                <div className="space-y-4">
                  <input name="name" placeholder="Class Name *" required className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} />
                  <input name="code" placeholder="Class Code *" required className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} />
                  <textarea name="description" placeholder="Description" className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`} rows="3"></textarea>
                  <div>
                    <label className={`block mb-2 text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Select Teacher *</label>
                    <select name="teacher_id" required className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}>
                      <option value="">Select a teacher</option>
                      {teachers.map((teacher) => (
                        <option key={teacher.id} value={teacher.teacher_id}>
                          {teacher.teacher_id} {teacher.department ? `(${teacher.department})` : ''}
                        </option>
                      ))}
                    </select>
                    {teachers.length === 0 && (
                      <p className={`text-xs mt-1 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>
                        ⚠️ No teachers available. Create a teacher first.
                      </p>
                    )}
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">Add</button>
                  <button type="button" onClick={() => setShowAddClass(false)} className={`px-4 py-2 rounded-lg transition ${darkMode ? 'bg-gray-600 text-white hover:bg-gray-700' : 'bg-gray-300 hover:bg-gray-400'}`}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Enroll Student Modal */}
        {showEnrollStudent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-8 rounded-xl max-w-md w-full shadow-2xl`}>
              <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Enroll Student in Class</h2>
              <div className="space-y-4">
                <div>
                  <label className={`block mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Select Class</label>
                  <select
                    value={selectedClassForEnroll}
                    onChange={(e) => setSelectedClassForEnroll(e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                  >
                    <option value="">Select a class</option>
                    {classes.map((cls) => (
                      <option key={cls.id} value={cls.id}>{cls.name} ({cls.code})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={`block mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Select Student</label>
                  <select
                    value={selectedStudentForEnroll}
                    onChange={(e) => setSelectedStudentForEnroll(e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                  >
                    <option value="">Select a student</option>
                    {students.map((student) => (
                      <option key={student.id} value={student.id}>{student.student_id}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button onClick={handleEnrollStudent} className="px-4 py-2 bg-yellow-600 text-white rounded">Enroll</button>
                <button onClick={() => setShowEnrollStudent(false)} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
              </div>
            </div>
          </div>
        )}

        {/* Lists Section with Search */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Students List */}
          <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-6 rounded-2xl shadow-2xl border ${
            darkMode ? 'border-gray-700' : 'border-gray-200'
          }`}>
            <h3 className={`text-2xl font-bold mb-4 bg-gradient-to-r ${
              darkMode 
                ? 'from-blue-400 to-cyan-400' 
                : 'from-blue-600 to-cyan-600'
            } bg-clip-text text-transparent`}>Students List</h3>
            <input
              type="text"
              placeholder="Search by Student ID..."
              value={studentSearch}
              onChange={(e) => setStudentSearch(e.target.value)}
              className={`w-full px-4 py-2 mb-4 rounded-lg border ${
                darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                  : 'bg-gray-100 border-gray-300'
              }`}
            />
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredStudents.length === 0 ? (
                <p className={darkMode ? 'text-gray-500' : 'text-gray-500'}>No students found</p>
              ) : (
                filteredStudents.map((student) => (
                  <div key={student.id} className={`p-4 border rounded-xl hover:shadow-lg transition-all transform hover:scale-[1.02] ${
                    darkMode 
                      ? 'bg-gradient-to-r from-gray-700/50 to-gray-800/50 border-gray-600 hover:border-blue-500' 
                      : 'bg-gradient-to-r from-blue-50 to-indigo-50 border-gray-200 hover:border-blue-300'
                  }`}>
                    <p className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-800'}`}>{student.student_id}</p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>User ID: {student.user_id}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Classes List */}
          <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-6 rounded-2xl shadow-2xl border ${
            darkMode ? 'border-gray-700' : 'border-gray-200'
          }`}>
            <h3 className={`text-2xl font-bold mb-4 bg-gradient-to-r ${
              darkMode 
                ? 'from-green-400 to-emerald-400' 
                : 'from-green-600 to-emerald-600'
            } bg-clip-text text-transparent`}>Classes List</h3>
            <input
              type="text"
              placeholder="Search by Name or Code..."
              value={classSearch}
              onChange={(e) => setClassSearch(e.target.value)}
              className={`w-full px-4 py-2 mb-4 rounded-lg border ${
                darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                  : 'bg-gray-100 border-gray-300'
              }`}
            />
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredClasses.length === 0 ? (
                <p className={darkMode ? 'text-gray-500' : 'text-gray-500'}>No classes found</p>
              ) : (
                filteredClasses.map((cls) => (
                  <div key={cls.id} className={`p-4 border rounded-xl hover:shadow-lg transition-all transform hover:scale-[1.02] ${
                    darkMode 
                      ? 'bg-gradient-to-r from-gray-700/50 to-gray-800/50 border-gray-600 hover:border-green-500' 
                      : 'bg-gradient-to-r from-green-50 to-emerald-50 border-gray-200 hover:border-green-300'
                  }`}>
                    <p className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-800'}`}>{cls.name}</p>
                    <p className={`text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{cls.code}</p>
                    <p className={`text-xs mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{cls.description || 'No description'}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Teachers List (New) */}
          <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-6 rounded-2xl shadow-2xl border ${
            darkMode ? 'border-gray-700' : 'border-gray-200'
          }`}>
            <h3 className={`text-2xl font-bold mb-4 bg-gradient-to-r ${
              darkMode 
                ? 'from-purple-400 to-pink-400' 
                : 'from-purple-600 to-pink-600'
            } bg-clip-text text-transparent`}>Teachers List</h3>
            <input
              type="text"
              placeholder="Search by Name, ID or Department..."
              value={teacherSearch}
              onChange={(e) => setTeacherSearch(e.target.value)}
              className={`w-full px-4 py-2 mb-4 rounded-lg border ${
                darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                  : 'bg-gray-100 border-gray-300'
              }`}
            />
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredTeachers.length === 0 ? (
                <p className={darkMode ? 'text-gray-500' : 'text-gray-500'}>No teachers found</p>
              ) : (
                filteredTeachers.map((teacher) => (
                  <div key={teacher.id} className={`p-4 border rounded-xl hover:shadow-lg transition-all transform hover:scale-[1.02] ${
                    darkMode 
                      ? 'bg-gradient-to-r from-gray-700/50 to-gray-800/50 border-gray-600 hover:border-purple-500' 
                      : 'bg-gradient-to-r from-purple-50 to-pink-50 border-gray-200 hover:border-purple-300'
                  }`}>
                    <p className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                      {teacher.full_name || 'No Name'}
                    </p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>ID: {teacher.teacher_id}</p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Department: {teacher.department || 'N/A'}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard



