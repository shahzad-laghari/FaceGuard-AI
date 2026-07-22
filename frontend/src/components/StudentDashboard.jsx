// import React, { useState, useEffect } from 'react'
// import { useAuth } from '../context/AuthContext'
// import { useTheme } from '../context/ThemeContext'
// import api from '../services/api'

// function StudentDashboard() {
//   const { user, logout } = useAuth()
//   const { darkMode, toggleDarkMode } = useTheme()
//   const [classes, setClasses] = useState([])
//   const [selectedClass, setSelectedClass] = useState('')
//   const [stats, setStats] = useState(null)
//   const [alerts, setAlerts] = useState([])
//   const [loading, setLoading] = useState(false)
//   const [studentId, setStudentId] = useState(null)
//   const [showFaceRegister, setShowFaceRegister] = useState(false)
//   const [faceImage, setFaceImage] = useState(null)
//   const [registering, setRegistering] = useState(false)

//   useEffect(() => {
//     loadClasses()
//     loadAlerts()
//     findStudentId()
//   }, [])

//   useEffect(() => {
//     if (selectedClass && studentId) {
//       loadStats()
//     }
//   }, [selectedClass, studentId])

//   const findStudentId = async () => {
//     if (!user) return
//     try {
//       const studentsRes = await api.get('/api/students')
//       const student = studentsRes.data.find(s => s.user_id === user.id.toString())
//       if (student) {
//         setStudentId(student.id)
//       }
//     } catch (error) {
//       console.error('Error finding student:', error)
//     }
//   }

//   const loadClasses = async () => {
//     try {
//       const response = await api.get('/api/classes')
//       console.log('Classes loaded:', response.data)
//       setClasses(response.data || [])
//     } catch (error) {
//       console.error('Error loading classes:', error)
//       console.error('Error details:', error.response?.data)
//       setClasses([]) // Set empty array on error
//     }
//   }

//   const loadStats = async () => {
//     if (!selectedClass || !studentId) return

//     setLoading(true)
//     try {
//       const response = await api.get(`/api/attendance/stats/${studentId}/${selectedClass}`)
//       setStats(response.data)
//     } catch (error) {
//       console.error('Error loading stats:', error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const loadAlerts = async () => {
//     if (!studentId) return

//     try {
//       const response = await api.get(`/api/alerts/student/${studentId}`)
//       setAlerts(response.data)
//     } catch (error) {
//       console.error('Error loading alerts:', error)
//     }
//   }

//   const handleFaceCapture = () => {
//     const video = document.createElement('video')
//     const canvas = document.createElement('canvas')
//     const ctx = canvas.getContext('2d')

//     navigator.mediaDevices.getUserMedia({ video: true })
//       .then(stream => {
//         video.srcObject = stream
//         video.play()

//         video.onloadedmetadata = () => {
//           canvas.width = video.videoWidth
//           canvas.height = video.videoHeight
//           ctx.drawImage(video, 0, 0)
//           const imageBase64 = canvas.toDataURL('image/jpeg')
//           setFaceImage(imageBase64)
//           stream.getTracks().forEach(track => track.stop())
//         }
//       })
//       .catch(err => {
//         alert('Could not access camera: ' + err.message)
//       })
//   }

//   const handleFaceRegister = async () => {
//     if (!faceImage || !studentId) {
//       alert('Please capture your face first')
//       return
//     }

//     setRegistering(true)
//     try {
//       await api.post('/api/face/register', {
//         student_id: studentId,
//         image_base64: faceImage
//       })
//       alert('Face registered successfully!')
//       setShowFaceRegister(false)
//       setFaceImage(null)
//     } catch (error) {
//       alert(error.response?.data?.detail || 'Failed to register face')
//     } finally {
//       setRegistering(false)
//     }
//   }

//   const downloadReport = async (format) => {
//     if (!selectedClass || !studentId) {
//       alert('Please select a class first')
//       return
//     }

//     try {
//       const response = await api.get(`/api/reports/${format}`, {
//         params: {
//           student_id: studentId,
//           class_id: selectedClass
//         },
//         responseType: 'blob'
//       })

//       const url = window.URL.createObjectURL(new Blob([response.data]))
//       const link = document.createElement('a')
//       link.href = url
//       link.setAttribute('download', `attendance_report.${format}`)
//       document.body.appendChild(link)
//       link.click()
//       link.remove()
//       window.URL.revokeObjectURL(url)
//     } catch (error) {
//       alert('Error downloading report')
//     }
//   }

//   return (
//     <div className={`min-h-screen transition-colors duration-300 ${darkMode
//       ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'
//       : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
//       }`}>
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
//                 <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Student Dashboard</p>
//               </div>
//             </div>
//             <div className="flex items-center gap-4">
//               <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
//                 Welcome, <span className="font-semibold">{user?.full_name}</span>
//               </span>
//               <button
//                 onClick={toggleDarkMode}
//                 className={`p-2 rounded-lg transition-all duration-200 ${darkMode
//                   ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600'
//                   : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//                   }`}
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
//           <h2 className={`text-4xl font-bold mb-2 bg-gradient-to-r ${darkMode
//             ? 'from-indigo-400 via-purple-400 to-pink-400'
//             : 'from-indigo-600 via-purple-600 to-pink-600'
//             } bg-clip-text text-transparent`}>
//             My Dashboard
//           </h2>
//           <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//             View your attendance and manage your profile
//           </p>
//         </div>
//       </div>

//       <div className="container mx-auto px-6 pb-12">
//         {/* Face Registration Card */}
//         <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-8 rounded-2xl shadow-2xl mb-6 border ${darkMode ? 'border-gray-700' : 'border-gray-200'
//           }`}>
//           <div className="flex justify-between items-center mb-4">
//             <h3 className={`text-2xl font-bold bg-gradient-to-r ${darkMode
//               ? 'from-indigo-400 to-purple-400'
//               : 'from-indigo-600 to-purple-600'
//               } bg-clip-text text-transparent`}>Face Registration</h3>
//             <button
//               onClick={() => setShowFaceRegister(true)}
//               className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-105 shadow-lg font-semibold"
//             >
//               📸 Register Face
//             </button>
//           </div>
//           <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Register your face to enable automatic attendance</p>
//         </div>

//         {/* Attendance Section */}
//         <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-8 rounded-2xl shadow-2xl mb-6 border ${darkMode ? 'border-gray-700' : 'border-gray-200'
//           }`}>
//           <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${darkMode
//             ? 'from-green-400 to-emerald-400'
//             : 'from-green-600 to-emerald-600'
//             } bg-clip-text text-transparent`}>My Attendance</h3>

//           <div className="mb-6">
//             <label className={`block font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Select Class</label>
//             <select
//               value={selectedClass}
//               onChange={(e) => setSelectedClass(e.target.value)}
//               className={`w-full px-4 py-3 border rounded-xl transition-all ${darkMode
//                 ? 'bg-gray-700 border-gray-600 text-white'
//                 : 'bg-white border-gray-300'
//                 }`}
//             >
//               <option value="">Select a class</option>
//               {classes && classes.length > 0 ? (
//                 classes.map((cls) => (
//                   <option key={cls.id} value={cls.id}>
//                     {cls.name} ({cls.code})
//                   </option>
//                 ))
//               ) : (
//                 <option value="" disabled>No classes available - You may not be enrolled in any class</option>
//               )}
//             </select>
//             {classes.length === 0 && (
//               <p className={`text-sm mt-2 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>
//                 ⚠️ No classes found. Please contact admin to enroll you in a class.
//               </p>
//             )}
//           </div>

//           {loading ? (
//             <div className="text-center py-8">
//               <div className={`inline-block animate-spin rounded-full h-8 w-8 border-b-2 ${darkMode ? 'border-indigo-400' : 'border-indigo-600'
//                 }`}></div>
//             </div>
//           ) : stats ? (
//             <div className="space-y-6">
//               {/* Stats Cards with Gradients */}
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                 <div className={`relative overflow-hidden rounded-xl shadow-lg ${darkMode ? 'bg-gradient-to-br from-blue-900/80 to-blue-800/80' : 'bg-gradient-to-br from-blue-500 to-blue-600'
//                   }`}>
//                   <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
//                   <div className="relative p-4 text-white text-center">
//                     <p className="text-sm opacity-90 mb-1">Total Classes</p>
//                     <p className="text-3xl font-bold">{stats.total_classes}</p>
//                   </div>
//                 </div>
//                 <div className={`relative overflow-hidden rounded-xl shadow-lg ${darkMode ? 'bg-gradient-to-br from-green-900/80 to-green-800/80' : 'bg-gradient-to-br from-green-500 to-green-600'
//                   }`}>
//                   <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
//                   <div className="relative p-4 text-white text-center">
//                     <p className="text-sm opacity-90 mb-1">Present</p>
//                     <p className="text-3xl font-bold">{stats.present_count}</p>
//                   </div>
//                 </div>
//                 <div className={`relative overflow-hidden rounded-xl shadow-lg ${darkMode ? 'bg-gradient-to-br from-red-900/80 to-red-800/80' : 'bg-gradient-to-br from-red-500 to-red-600'
//                   }`}>
//                   <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
//                   <div className="relative p-4 text-white text-center">
//                     <p className="text-sm opacity-90 mb-1">Absent</p>
//                     <p className="text-3xl font-bold">{stats.absent_count}</p>
//                   </div>
//                 </div>
//                 <div className={`relative overflow-hidden rounded-xl shadow-lg border-2 ${stats.is_below_threshold
//                   ? darkMode ? 'bg-gradient-to-br from-red-900/80 to-red-800/80 border-red-500' : 'bg-gradient-to-br from-red-500 to-red-600 border-red-400'
//                   : darkMode ? 'bg-gradient-to-br from-green-900/80 to-green-800/80 border-green-500' : 'bg-gradient-to-br from-green-500 to-green-600 border-green-400'
//                   }`}>
//                   <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
//                   <div className="relative p-4 text-white text-center">
//                     <p className="text-sm opacity-90 mb-1">Attendance %</p>
//                     <p className="text-3xl font-bold">{stats.attendance_percentage.toFixed(1)}%</p>
//                     {stats.is_below_threshold && (
//                       <p className="text-xs mt-1 opacity-90">⚠ Below 75%!</p>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               <div className="flex gap-4">
//                 <button
//                   onClick={() => downloadReport('pdf')}
//                   className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl hover:from-red-700 hover:to-red-800 transition-all transform hover:scale-105 shadow-lg font-semibold"
//                 >
//                   📄 Download PDF
//                 </button>
//                 <button
//                   onClick={() => downloadReport('excel')}
//                   className="px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all transform hover:scale-105 shadow-lg font-semibold"
//                 >
//                   📊 Download Excel
//                 </button>
//               </div>
//             </div>
//           ) : (
//             <p className={`text-center py-8 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Select a class to view attendance</p>
//           )}
//         </div>

//         {/* Alerts Section */}
//         <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-8 rounded-2xl shadow-2xl border ${darkMode ? 'border-gray-700' : 'border-gray-200'
//           }`}>
//           <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${darkMode
//             ? 'from-yellow-400 to-orange-400'
//             : 'from-yellow-600 to-orange-600'
//             } bg-clip-text text-transparent`}>Alerts & Notifications</h3>
//           <div className="space-y-2">
//             {alerts.length === 0 ? (
//               <p className="text-gray-600">No alerts</p>
//             ) : (
//               alerts.map((alert) => (
//                 <div
//                   key={alert.id}
//                   className={`p-4 rounded-xl border-2 transition-all transform hover:scale-[1.02] ${alert.alert_type === 'low_attendance'
//                     ? darkMode
//                       ? 'bg-yellow-900/50 border-yellow-500'
//                       : 'bg-yellow-50 border-yellow-300'
//                     : darkMode
//                       ? 'bg-blue-900/50 border-blue-500'
//                       : 'bg-blue-50 border-blue-300'
//                     }`}
//                 >
//                   <p className={`font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{alert.message}</p>
//                   {alert.attendance_percentage && (
//                     <p className={`text-sm mt-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//                       Attendance: <span className="font-semibold">{alert.attendance_percentage.toFixed(1)}%</span>
//                     </p>
//                   )}
//                   <p className={`text-xs mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
//                     {new Date(alert.created_at).toLocaleString()}
//                   </p>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Face Registration Modal */}
//       {showFaceRegister && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white p-8 rounded-lg max-w-md w-full">
//             <h2 className="text-2xl font-bold mb-4">Register Your Face</h2>
//             <div className="space-y-4">
//               {faceImage ? (
//                 <div>
//                   <img src={faceImage} alt="Captured face" className="w-full rounded mb-4" />
//                   <div className="flex gap-2">
//                     <button
//                       onClick={handleFaceRegister}
//                       disabled={registering}
//                       className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
//                     >
//                       {registering ? 'Registering...' : 'Register Face'}
//                     </button>
//                     <button
//                       onClick={() => setFaceImage(null)}
//                       className="px-4 py-2 bg-gray-300 rounded"
//                     >
//                       Retake
//                     </button>
//                   </div>
//                 </div>
//               ) : (
//                 <div>
//                   <p className="mb-4 text-gray-600">Click the button below to capture your face</p>
//                   <button
//                     onClick={handleFaceCapture}
//                     className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//                   >
//                     Capture Face
//                   </button>
//                 </div>
//               )}
//             </div>
//             <button
//               onClick={() => {
//                 setShowFaceRegister(false)
//                 setFaceImage(null)
//               }}
//               className="mt-4 w-full px-4 py-2 bg-gray-300 rounded"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// export default StudentDashboard



// import React, { useState, useEffect, useRef } from 'react'
// import { useAuth } from '../context/AuthContext'
// import { useTheme } from '../context/ThemeContext'
// import api from '../services/api'

// function StudentDashboard() {
//   const { user, logout } = useAuth()
//   const { darkMode, toggleDarkMode } = useTheme()
//   const [classes, setClasses] = useState([])
//   const [selectedClass, setSelectedClass] = useState('')
//   const [stats, setStats] = useState(null)
//   const [alerts, setAlerts] = useState([])
//   const [loading, setLoading] = useState(false)
//   const [studentId, setStudentId] = useState(null)
//   const [showFaceRegister, setShowFaceRegister] = useState(false)
//   const [faceImage, setFaceImage] = useState(null)
//   const [registering, setRegistering] = useState(false)

//   const videoRef = useRef(null)
//   const streamRef = useRef(null)

//   useEffect(() => {
//     loadClasses()
//     loadAlerts()
//     findStudentId()
//   }, [])

//   useEffect(() => {
//     if (selectedClass && studentId) loadStats()
//   }, [selectedClass, studentId])

//   useEffect(() => {
//     if (showFaceRegister && !faceImage) startCamera()
//     else stopCamera()
//     return () => stopCamera()
//   }, [showFaceRegister, faceImage])

//   const startCamera = async () => {
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({ video: true })
//       if (videoRef.current) {
//         videoRef.current.srcObject = stream
//         streamRef.current = stream
//       }
//     } catch (err) { alert('Camera access denied: ' + err.message) }
//   }

//   const stopCamera = () => {
//     if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop())
//   }

//   const findStudentId = async () => {
//     try {
//       const res = await api.get('/api/students')
//       const student = res.data.find(s => s.user_id === user.id.toString())
//       if (student) setStudentId(student.id)
//     } catch (e) { console.error(e) }
//   }

//   const loadClasses = async () => {
//     try {
//       const res = await api.get('/api/classes')
//       setClasses(res.data || [])
//     } catch (e) { setClasses([]) }
//   }

//   const loadStats = async () => {
//     setLoading(true)
//     try {
//       const res = await api.get(`/api/attendance/stats/${studentId}/${selectedClass}`)
//       setStats(res.data)
//     } catch (e) { console.error(e) }
//     finally { setLoading(false) }
//   }

//   const loadAlerts = async () => {
//     try {
//       const res = await api.get(`/api/alerts/student/${studentId}`)
//       setAlerts(res.data)
//     } catch (e) { console.error(e) }
//   }

//   const handleFaceCapture = () => {
//     if (videoRef.current) {
//       const canvas = document.createElement('canvas')
//       canvas.width = videoRef.current.videoWidth
//       canvas.height = videoRef.current.videoHeight
//       canvas.getContext('2d').drawImage(videoRef.current, 0, 0)
//       setFaceImage(canvas.toDataURL('image/jpeg'))
//       stopCamera()
//     }
//   }

//   const handleFaceRegister = async () => {
//     setRegistering(true)
//     try {
//       await api.post('/api/face/register', { student_id: studentId, image_base64: faceImage })
//       alert('Success!')
//       setShowFaceRegister(false)
//       setFaceImage(null)
//     } catch (e) { alert('Failed to register') }
//     finally { setRegistering(false) }
//   }

//   return (
//     <div className={`min-h-screen transition-all duration-500 ${darkMode ? 'bg-[#0f172a] text-white' : 'bg-[#f8fafc] text-slate-900'}`}>

//       {/* Navbar */}
//       <nav className={`sticky top-0 z-40 backdrop-blur-md border-b ${darkMode ? 'bg-slate-900/70 border-slate-800' : 'bg-white/70 border-slate-200'}`}>
//         <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
//           <div className="flex items-center gap-2">
//             <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
//               <span className="text-white font-bold text-xl">F</span>
//             </div>
//             <span className="font-bold text-xl tracking-tight">FaceGuard <span className="text-indigo-500">AI</span></span>
//           </div>
//           <div className="flex items-center gap-4">
//             <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-slate-200/50 transition-colors">
//               {darkMode ? '☀️' : '🌙'}
//             </button>
//             <div className="h-8 w-[1px] bg-slate-300"></div>
//             <div className="hidden md:block text-right">
//               <p className="text-sm font-medium">{user?.full_name}</p>
//               <p className="text-[10px] opacity-60 uppercase tracking-widest">Student</p>
//             </div>
//             <button onClick={logout} className="bg-red-500/10 text-red-500 px-4 py-2 rounded-lg font-semibold hover:bg-red-500 hover:text-white transition-all">Logout</button>
//           </div>
//         </div>
//       </nav>

//       <main className="max-w-7xl mx-auto px-4 py-8">
//         {/* Welcome Header */}
//         <div className="mb-10">
//           <h2 className="text-3xl font-bold mb-2">Student Dashboard</h2>
//           <p className="opacity-60 text-lg">Manage your face identity and track your attendance.</p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

//           {/* Left Column: Stats & Registration */}
//           <div className="lg:col-span-2 space-y-8">

//             {/* Registration Card */}
//             <div className={`p-1 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-2xl`}>
//               <div className={`p-6 rounded-[calc(1.5rem-1px)] h-full ${darkMode ? 'bg-slate-900' : 'bg-white'} flex flex-col md:flex-row items-center justify-between gap-6`}>
//                 <div className="flex-1">
//                   <h3 className="text-2xl font-bold mb-2">Face Identity</h3>
//                   <p className="opacity-70 mb-4">Register your face to ensure you never mark attendance manually again.</p>
//                   <button onClick={() => setShowFaceRegister(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-2xl font-bold transition-transform active:scale-95 shadow-lg shadow-indigo-600/30">
//                     📸 Start Registration
//                   </button>
//                 </div>
//                 <div className="w-32 h-32 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center border-4 border-indigo-500/20">
//                   <span className="text-4xl text-indigo-500">👤</span>
//                 </div>
//               </div>
//             </div>

//             {/* Attendance Section */}
//             <section className={`p-8 rounded-3xl shadow-sm border ${darkMode ? 'bg-slate-800/40 border-slate-700' : 'bg-white border-slate-200'}`}>
//               <div className="flex items-center justify-between mb-8">
//                 <h3 className="text-xl font-bold flex items-center gap-2">
//                   <span className="w-2 h-6 bg-green-500 rounded-full"></span>
//                   My Attendance
//                 </h3>
//                 <select
//                   value={selectedClass}
//                   onChange={(e) => setSelectedClass(e.target.value)}
//                   className={`px-4 py-2 rounded-xl outline-none border focus:ring-2 ring-indigo-500/20 ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
//                 >
//                   <option value="">Select a Class</option>
//                   {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
//                 </select>
//               </div>

//               {loading ? (
//                 <div className="flex justify-center py-10"><div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div></div>
//               ) : stats ? (
//                 <div className="space-y-8">
//                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                     {[
//                       { label: 'Total', val: stats.total_classes, color: 'text-blue-500', bg: 'bg-blue-500/10' },
//                       { label: 'Present', val: stats.present_count, color: 'text-green-500', bg: 'bg-green-500/10' },
//                       { label: 'Absent', val: stats.absent_count, color: 'text-red-500', bg: 'bg-red-500/10' },
//                       { label: 'Ratio', val: `${stats.attendance_percentage.toFixed(0)}%`, color: 'text-indigo-500', bg: 'bg-indigo-500/10' }
//                     ].map((item, i) => (
//                       <div key={i} className={`${item.bg} p-5 rounded-2xl text-center`}>
//                         <p className={`text-xs font-bold uppercase tracking-wider mb-1 opacity-70`}>{item.label}</p>
//                         <p className={`text-3xl font-black ${item.color}`}>{item.val}</p>
//                       </div>
//                     ))}
//                   </div>
//                   <div className="flex flex-wrap gap-4">
//                     <button onClick={() => alert('PDF feature')} className="flex-1 py-3 bg-red-500 text-white rounded-xl font-bold shadow-lg shadow-red-500/20 hover:scale-[1.02] transition-transform">Download PDF</button>
//                     <button onClick={() => alert('Excel feature')} className="flex-1 py-3 bg-emerald-600 text-white rounded-xl font-bold shadow-lg shadow-emerald-500/20 hover:scale-[1.02] transition-transform">Download Excel</button>
//                   </div>
//                 </div>
//               ) : (
//                 <div className="text-center py-20 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-3xl">
//                   <p className="opacity-40">Choose a class from the menu above to see stats</p>
//                 </div>
//               )}
//             </section>
//           </div>

//           {/* Right Column: Alerts */}
//           <div className="space-y-8">
//             <section className={`p-6 rounded-3xl shadow-sm border h-full ${darkMode ? 'bg-slate-800/40 border-slate-700' : 'bg-white border-slate-200'}`}>
//               <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
//                 <span className="w-2 h-6 bg-orange-500 rounded-full"></span>
//                 Notifications
//               </h3>
//               <div className="space-y-4">
//                 {alerts.length === 0 ? (
//                   <div className="text-center py-10 opacity-40">No new alerts</div>
//                 ) : (
//                   alerts.map(a => (
//                     <div key={a.id} className={`p-4 rounded-2xl border-l-4 border-orange-500 ${darkMode ? 'bg-slate-900/50' : 'bg-orange-50'}`}>
//                       <p className="font-semibold text-sm">{a.message}</p>
//                       <p className="text-[10px] mt-2 opacity-50 uppercase tracking-widest">{new Date(a.created_at).toLocaleDateString()}</p>
//                     </div>
//                   ))
//                 )}
//               </div>
//             </section>
//           </div>

//         </div>
//       </main>

//       {/* Modern Face Register Modal */}
//       {showFaceRegister && (
//         <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
//           <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-lg" onClick={() => setShowFaceRegister(false)}></div>
//           <div className={`relative w-full max-w-lg p-8 rounded-[3rem] shadow-2xl ${darkMode ? 'bg-slate-900 border border-slate-700' : 'bg-white'}`}>
//             <h2 className="text-2xl font-black text-center mb-6 uppercase tracking-tight">Identity Scan</h2>

//             <div className="relative aspect-square max-w-[300px] mx-auto mb-8">
//               {/* Scanner Circle */}
//               <div className="absolute inset-0 border-4 border-indigo-500/30 rounded-full animate-pulse"></div>
//               <div className="w-full h-full rounded-full overflow-hidden border-4 border-indigo-500 shadow-[0_0_30px_rgba(99,102,241,0.5)] relative">
//                 {faceImage ? (
//                   <img src={faceImage} className="w-full h-full object-cover" />
//                 ) : (
//                   <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover scale-x-[-1]" />
//                 )}
//                 {/* Scan line effect */}
//                 {!faceImage && <div className="absolute top-0 left-0 w-full h-1 bg-indigo-400 shadow-[0_0_15px_rgba(99,102,241,1)] animate-[scan_3s_infinite]"></div>}
//               </div>
//             </div>

//             <div className="space-y-4">
//               {!faceImage ? (
//                 <button onClick={handleFaceCapture} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-indigo-600/30 hover:scale-[1.02] transition-transform">CAPTURE FACE</button>
//               ) : (
//                 <div className="flex flex-col gap-3">
//                   <button onClick={handleFaceRegister} disabled={registering} className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-emerald-500/20">
//                     {registering ? 'PROCESSING...' : 'CONFIRM IDENTITY'}
//                   </button>
//                   <button onClick={() => setFaceImage(null)} className="w-full py-3 bg-slate-200 dark:bg-slate-800 rounded-2xl font-bold">RETAKE PHOTO</button>
//                 </div>
//               )}
//               <button onClick={() => setShowFaceRegister(false)} className="w-full py-2 opacity-40 font-bold hover:opacity-100 transition-opacity">CANCEL</button>
//             </div>
//           </div>
//         </div>
//       )}

//       <style dangerouslySetInnerHTML={{
//         __html: `
//         @keyframes scan {
//           0% { top: 0% }
//           50% { top: 100% }
//           100% { top: 0% }
//         }
//       `}} />
//     </div>
//   )
// }

// export default StudentDashboard


// import React, { useState, useEffect, useRef } from 'react'
// import { useAuth } from '../context/AuthContext'
// import { useTheme } from '../context/ThemeContext'
// import api from '../services/api'

// function StudentDashboard() {
//   const { user, logout } = useAuth()
//   const { darkMode, toggleDarkMode } = useTheme()
//   const [classes, setClasses] = useState([])
//   const [selectedClass, setSelectedClass] = useState('')
//   const [stats, setStats] = useState(null)
//   const [alerts, setAlerts] = useState([])
//   const [loading, setLoading] = useState(false)
//   const [studentId, setStudentId] = useState(null)
//   const [showFaceRegister, setShowFaceRegister] = useState(false)
//   const [faceImage, setFaceImage] = useState(null)
//   const [registering, setRegistering] = useState(false)

//   // Camera related
//   const videoRef = useRef(null)
//   const [stream, setStream] = useState(null)
//   const [cameraLoading, setCameraLoading] = useState(false)
//   const [cameraError, setCameraError] = useState('')

//   useEffect(() => {
//     loadClasses()
//     loadAlerts()
//     findStudentId()
//   }, [])

//   useEffect(() => {
//     if (selectedClass && studentId) {
//       loadStats()
//     }
//   }, [selectedClass, studentId])

//   // Camera start/stop when modal opens/closes
//   useEffect(() => {
//     if (showFaceRegister && !faceImage) {
//       startCamera()
//     }
//     return () => {
//       stopCamera()
//     }
//   }, [showFaceRegister, faceImage])

//   const startCamera = async () => {
//     setCameraLoading(true)
//     setCameraError('')
//     try {
//       const newStream = await navigator.mediaDevices.getUserMedia({
//         video: { facingMode: 'user' }
//       })
//       if (videoRef.current) {
//         videoRef.current.srcObject = newStream
//       }
//       setStream(newStream)
//       setCameraLoading(false)
//     } catch (err) {
//       setCameraError('Camera access denied or not available.')
//       setCameraLoading(false)
//     }
//   }

//   const stopCamera = () => {
//     if (stream) {
//       stream.getTracks().forEach(track => track.stop())
//       setStream(null)
//     }
//   }

//   const handleCapture = () => {
//     if (!videoRef.current) return
//     const video = videoRef.current
//     const canvas = document.createElement('canvas')
//     canvas.width = video.videoWidth
//     canvas.height = video.videoHeight
//     const ctx = canvas.getContext('2d')
//     if (ctx) {
//       // Unmirror for saving (display was mirrored)
//       ctx.scale(-1, 1)
//       ctx.translate(-canvas.width, 0)
//       ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
//       const imageBase64 = canvas.toDataURL('image/jpeg')
//       setFaceImage(imageBase64)
//       stopCamera()
//     }
//   }

//   const findStudentId = async () => {
//     if (!user) return
//     try {
//       const studentsRes = await api.get('/api/students')
//       const student = studentsRes.data.find(s => s.user_id === user.id.toString())
//       if (student) {
//         setStudentId(student.id)
//       }
//     } catch (error) {
//       console.error('Error finding student:', error)
//     }
//   }

//   const loadClasses = async () => {
//     try {
//       const response = await api.get('/api/classes')
//       console.log('Classes loaded:', response.data)
//       setClasses(response.data || [])
//     } catch (error) {
//       console.error('Error loading classes:', error)
//       setClasses([])
//     }
//   }

//   const loadStats = async () => {
//     if (!selectedClass || !studentId) return
//     setLoading(true)
//     try {
//       const response = await api.get(`/api/attendance/stats/${studentId}/${selectedClass}`)
//       setStats(response.data)
//     } catch (error) {
//       console.error('Error loading stats:', error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const loadAlerts = async () => {
//     if (!studentId) return
//     try {
//       const response = await api.get(`/api/alerts/student/${studentId}`)
//       setAlerts(response.data)
//     } catch (error) {
//       console.error('Error loading alerts:', error)
//     }
//   }

//   const handleFaceRegister = async () => {
//     if (!faceImage || !studentId) {
//       alert('Please capture your face first')
//       return
//     }
//     setRegistering(true)
//     try {
//       await api.post('/api/face/register', {
//         student_id: studentId,
//         image_base64: faceImage
//       })
//       alert('Face registered successfully!')
//       setShowFaceRegister(false)
//       setFaceImage(null)
//     } catch (error) {
//       alert(error.response?.data?.detail || 'Failed to register face')
//     } finally {
//       setRegistering(false)
//     }
//   }

//   const downloadReport = async (format) => {
//     if (!selectedClass || !studentId) {
//       alert('Please select a class first')
//       return
//     }
//     try {
//       const response = await api.get(`/api/reports/${format}`, {
//         params: { student_id: studentId, class_id: selectedClass },
//         responseType: 'blob'
//       })
//       const url = window.URL.createObjectURL(new Blob([response.data]))
//       const link = document.createElement('a')
//       link.href = url
//       link.setAttribute('download', `attendance_report.${format}`)
//       document.body.appendChild(link)
//       link.click()
//       link.remove()
//       window.URL.revokeObjectURL(url)
//     } catch (error) {
//       alert('Error downloading report')
//     }
//   }

//   return (
//     <div className={`min-h-screen transition-colors duration-300 ${darkMode
//       ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'
//       : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
//       }`}>
//       {/* Navigation */}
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
//                 <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Student Dashboard</p>
//               </div>
//             </div>
//             <div className="flex items-center gap-4">
//               <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
//                 Welcome, <span className="font-semibold">{user?.full_name}</span>
//               </span>
//               <button
//                 onClick={toggleDarkMode}
//                 className={`p-2 rounded-lg transition-all duration-200 ${darkMode
//                   ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600'
//                   : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//                   }`}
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
//           <h2 className={`text-4xl font-bold mb-2 bg-gradient-to-r ${darkMode
//             ? 'from-indigo-400 via-purple-400 to-pink-400'
//             : 'from-indigo-600 via-purple-600 to-pink-600'
//             } bg-clip-text text-transparent`}>
//             My Dashboard
//           </h2>
//           <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//             View your attendance and manage your profile
//           </p>
//         </div>
//       </div>

//       <div className="container mx-auto px-6 pb-12">
//         {/* Face Registration Card */}
//         <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-8 rounded-2xl shadow-2xl mb-6 border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
//           <div className="flex justify-between items-center mb-4">
//             <h3 className={`text-2xl font-bold bg-gradient-to-r ${darkMode
//               ? 'from-indigo-400 to-purple-400'
//               : 'from-indigo-600 to-purple-600'
//               } bg-clip-text text-transparent`}>Face Registration</h3>
//             <button
//               onClick={() => {
//                 setShowFaceRegister(true)
//                 setFaceImage(null)
//               }}
//               className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-105 shadow-lg font-semibold"
//             >
//               📸 Register Face
//             </button>
//           </div>
//           <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Register your face to enable automatic attendance</p>
//         </div>

//         {/* Attendance Section */}
//         <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-8 rounded-2xl shadow-2xl mb-6 border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
//           <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${darkMode
//             ? 'from-green-400 to-emerald-400'
//             : 'from-green-600 to-emerald-600'
//             } bg-clip-text text-transparent`}>My Attendance</h3>
//           <div className="mb-6">
//             <label className={`block font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Select Class</label>
//             <select
//               value={selectedClass}
//               onChange={(e) => setSelectedClass(e.target.value)}
//               className={`w-full px-4 py-3 border rounded-xl transition-all ${darkMode
//                 ? 'bg-gray-700 border-gray-600 text-white'
//                 : 'bg-white border-gray-300'
//                 }`}
//             >
//               <option value="">Select a class</option>
//               {classes && classes.length > 0 ? (
//                 classes.map((cls) => (
//                   <option key={cls.id} value={cls.id}>
//                     {cls.name} ({cls.code})
//                   </option>
//                 ))
//               ) : (
//                 <option value="" disabled>No classes available - You may not be enrolled in any class</option>
//               )}
//             </select>
//             {classes.length === 0 && (
//               <p className={`text-sm mt-2 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>
//                 ⚠️ No classes found. Please contact admin to enroll you in a class.
//               </p>
//             )}
//           </div>

//           {loading ? (
//             <div className="text-center py-8">
//               <div className={`inline-block animate-spin rounded-full h-8 w-8 border-b-2 ${darkMode ? 'border-indigo-400' : 'border-indigo-600'}`}></div>
//             </div>
//           ) : stats ? (
//             <div className="space-y-6">
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                 <div className={`relative overflow-hidden rounded-xl shadow-lg ${darkMode ? 'bg-gradient-to-br from-blue-900/80 to-blue-800/80' : 'bg-gradient-to-br from-blue-500 to-blue-600'}`}>
//                   <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
//                   <div className="relative p-4 text-white text-center">
//                     <p className="text-sm opacity-90 mb-1">Total Classes</p>
//                     <p className="text-3xl font-bold">{stats.total_classes}</p>
//                   </div>
//                 </div>
//                 <div className={`relative overflow-hidden rounded-xl shadow-lg ${darkMode ? 'bg-gradient-to-br from-green-900/80 to-green-800/80' : 'bg-gradient-to-br from-green-500 to-green-600'}`}>
//                   <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
//                   <div className="relative p-4 text-white text-center">
//                     <p className="text-sm opacity-90 mb-1">Present</p>
//                     <p className="text-3xl font-bold">{stats.present_count}</p>
//                   </div>
//                 </div>
//                 <div className={`relative overflow-hidden rounded-xl shadow-lg ${darkMode ? 'bg-gradient-to-br from-red-900/80 to-red-800/80' : 'bg-gradient-to-br from-red-500 to-red-600'}`}>
//                   <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
//                   <div className="relative p-4 text-white text-center">
//                     <p className="text-sm opacity-90 mb-1">Absent</p>
//                     <p className="text-3xl font-bold">{stats.absent_count}</p>
//                   </div>
//                 </div>
//                 <div className={`relative overflow-hidden rounded-xl shadow-lg border-2 ${stats.is_below_threshold
//                   ? darkMode ? 'bg-gradient-to-br from-red-900/80 to-red-800/80 border-red-500' : 'bg-gradient-to-br from-red-500 to-red-600 border-red-400'
//                   : darkMode ? 'bg-gradient-to-br from-green-900/80 to-green-800/80 border-green-500' : 'bg-gradient-to-br from-green-500 to-green-600 border-green-400'
//                   }`}>
//                   <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
//                   <div className="relative p-4 text-white text-center">
//                     <p className="text-sm opacity-90 mb-1">Attendance %</p>
//                     <p className="text-3xl font-bold">{stats.attendance_percentage.toFixed(1)}%</p>
//                     {stats.is_below_threshold && (
//                       <p className="text-xs mt-1 opacity-90">⚠ Below 75%!</p>
//                     )}
//                   </div>
//                 </div>
//               </div>
//               <div className="flex gap-4">
//                 <button onClick={() => downloadReport('pdf')} className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl hover:from-red-700 hover:to-red-800 transition-all transform hover:scale-105 shadow-lg font-semibold">
//                   📄 Download PDF
//                 </button>
//                 <button onClick={() => downloadReport('excel')} className="px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all transform hover:scale-105 shadow-lg font-semibold">
//                   📊 Download Excel
//                 </button>
//               </div>
//             </div>
//           ) : (
//             <p className={`text-center py-8 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Select a class to view attendance</p>
//           )}
//         </div>

//         {/* Alerts Section */}
//         <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-8 rounded-2xl shadow-2xl border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
//           <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${darkMode
//             ? 'from-yellow-400 to-orange-400'
//             : 'from-yellow-600 to-orange-600'
//             } bg-clip-text text-transparent`}>Alerts & Notifications</h3>
//           <div className="space-y-2">
//             {alerts.length === 0 ? (
//               <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>No alerts</p>
//             ) : (
//               alerts.map((alert) => (
//                 <div
//                   key={alert.id}
//                   className={`p-4 rounded-xl border-2 transition-all transform hover:scale-[1.02] ${alert.alert_type === 'low_attendance'
//                     ? darkMode ? 'bg-yellow-900/50 border-yellow-500' : 'bg-yellow-50 border-yellow-300'
//                     : darkMode ? 'bg-blue-900/50 border-blue-500' : 'bg-blue-50 border-blue-300'
//                     }`}
//                 >
//                   <p className={`font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{alert.message}</p>
//                   {alert.attendance_percentage && (
//                     <p className={`text-sm mt-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//                       Attendance: <span className="font-semibold">{alert.attendance_percentage.toFixed(1)}%</span>
//                     </p>
//                   )}
//                   <p className={`text-xs mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
//                     {new Date(alert.created_at).toLocaleString()}
//                   </p>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Enhanced Face Registration Modal */}
//       {showFaceRegister && (
//         <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
//           <div className={`${darkMode ? 'bg-gray-900' : 'bg-white'} p-10 rounded-3xl max-w-lg w-full shadow-2xl`}>
//             <h2 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
//               Face Registration
//             </h2>
//             <p className="text-center text-gray-500 mb-8">Position your face inside the circle and stay still</p>

//             <div className="relative mx-auto w-80 h-80 mb-10">
//               {/* Pulsing border */}
//               <div className="absolute inset-0 rounded-full border-4 border-indigo-500 animate-pulse"></div>

//               {/* Video / Preview / Loading */}
//               <div className="absolute inset-0 rounded-full overflow-hidden shadow-2xl">
//                 {cameraLoading ? (
//                   <div className="w-full h-full bg-gray-200 flex items-center justify-center">
//                     <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-indigo-600"></div>
//                   </div>
//                 ) : cameraError ? (
//                   <div className="w-full h-full bg-red-100 flex items-center justify-center">
//                     <p className="text-red-600 text-center px-4">{cameraError}</p>
//                   </div>
//                 ) : faceImage ? (
//                   <img src={faceImage} alt="Captured" className="w-full h-full object-cover" />
//                 ) : (
//                   <video
//                     ref={videoRef}
//                     autoPlay
//                     playsInline
//                     muted
//                     className="w-full h-full object-cover scale-x-[-1]" // Mirror view
//                   />
//                 )}
//               </div>

//               {/* Scanner line (only when previewing) */}
//               {!faceImage && !cameraLoading && !cameraError && (
//                 <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
//                   <div className="absolute left-0 right-0 h-3 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-80 animate-scan shadow-lg"></div>
//                 </div>
//               )}
//             </div>

//             <div className="text-center">
//               {!faceImage ? (
//                 <button
//                   onClick={handleCapture}
//                   disabled={cameraLoading || !!cameraError}
//                   className="px-12 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-lg rounded-full shadow-2xl hover:shadow-indigo-500/50 transition disabled:opacity-50"
//                 >
//                   📸 Capture Face
//                 </button>
//               ) : (
//                 <div className="space-y-6">
//                   <div className="flex justify-center gap-6">
//                     <button
//                       onClick={handleFaceRegister}
//                       disabled={registering}
//                       className="px-10 py-4 bg-green-600 text-white font-bold rounded-full shadow-lg hover:bg-green-700 transition"
//                     >
//                       {registering ? 'Registering...' : '✓ Register Face'}
//                     </button>
//                     <button
//                       onClick={() => {
//                         setFaceImage(null)
//                         startCamera()
//                       }}
//                       className="px-10 py-4 bg-gray-600 text-white font-bold rounded-full shadow-lg hover:bg-gray-700 transition"
//                     >
//                       Retake
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>

//             <button
//               onClick={() => {
//                 setShowFaceRegister(false)
//                 setFaceImage(null)
//                 stopCamera()
//               }}
//               className="mt-10 w-full py-4 bg-gray-300 text-gray-800 font-bold rounded-full hover:bg-gray-400 transition"
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// export default StudentDashboard


import React, { useState, useEffect, useRef } from 'react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import api from '../services/api'

// --- CUSTOM STYLES (Animations & Scanner Effects) ---
const styles = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes scanMove {
    0% { top: 0%; opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { top: 100%; opacity: 0; }
  }
  .animate-fade-in-up {
    animation: fadeInUp 0.6s ease-out forwards;
  }
  .animate-scanner {
    animation: scanMove 2s linear infinite;
    box-shadow: 0 0 15px rgba(34, 211, 238, 0.8);
  }
  .tech-grid {
    background-image: linear-gradient(rgba(0, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 255, 255, 0.03) 1px, transparent 1px);
    background-size: 20px 20px;
  }
`;

// --- TOAST COMPONENT ---
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed top-5 right-5 z-[60] flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl transform transition-all animate-bounce-in ${
      type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
    }`}>
      <span className="text-xl">{type === 'success' ? '✓' : '⚠'}</span>
      <p className="font-semibold">{message}</p>
    </div>
  );
};

function StudentDashboard() {
  const { user, logout } = useAuth()
  const { darkMode, toggleDarkMode } = useTheme()
  const [classes, setClasses] = useState([])
  const [selectedClass, setSelectedClass] = useState('')
  const [stats, setStats] = useState(null)
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(false)
  const [studentId, setStudentId] = useState(null)
   
  // UI States
  const [toast, setToast] = useState(null)
  const [showFaceRegister, setShowFaceRegister] = useState(false)
  const [faceImage, setFaceImage] = useState(null)
  const [registering, setRegistering] = useState(false)

  // Camera related
  const videoRef = useRef(null)
  const [stream, setStream] = useState(null)
  const [cameraLoading, setCameraLoading] = useState(false)
  const [cameraError, setCameraError] = useState('')

  const showToast = (message, type = 'success') => setToast({ message, type })

  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);
    return () => document.head.removeChild(styleSheet);
  }, []);

  useEffect(() => {
    loadClasses()
    loadAlerts()
    findStudentId()
  }, [])

  useEffect(() => {
    if (selectedClass && studentId) loadStats()
  }, [selectedClass, studentId])

  // --- CAMERA LIFECYCLE ---
  useEffect(() => {
    if (showFaceRegister && !faceImage) {
      startCamera()
    } else {
      stopCamera()
    }
    return () => stopCamera()
  }, [showFaceRegister, faceImage])

  // 1. Start HD Camera
  const startCamera = async () => {
    stopCamera();
    setCameraLoading(true)
    setCameraError('')
    try {
      const newStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }
      })
      setStream(newStream)
      if (videoRef.current) videoRef.current.srcObject = newStream
      setCameraLoading(false)
    } catch (err) {
      setCameraError('Camera access denied.')
      setCameraLoading(false)
    }
  }

  // 2. Hard Stop Camera (Light Off Fix)
  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => { track.stop(); track.enabled = false; });
      setStream(null);
    }
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(t => t.stop());
      videoRef.current.srcObject = null;
    }
  }

  // 3. Capture Logic
  const handleCapture = () => {
    if (!videoRef.current) return
    const video = videoRef.current
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.scale(-1, 1)
      ctx.translate(-canvas.width, 0)
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
      const imageBase64 = canvas.toDataURL('image/jpeg', 0.95)
      stopCamera() 
      setFaceImage(imageBase64)
    }
  }

  // API Calls
  const findStudentId = async () => { if (!user) return; try { const r = await api.get('/api/students'); const s = r.data.find(x => x.user_id === user.id.toString()); if(s) setStudentId(s.id); } catch(e){} }
  const loadClasses = async () => { try { const r = await api.get('/api/classes'); setClasses(r.data || []); } catch(e){} }
  const loadStats = async () => { if(!selectedClass || !studentId) return; setLoading(true); try { const r = await api.get(`/api/attendance/stats/${studentId}/${selectedClass}`); setStats(r.data); } catch(e){} finally { setLoading(false); } }
  const loadAlerts = async () => { if(!studentId) return; try { const r = await api.get(`/api/alerts/student/${studentId}`); setAlerts(r.data); } catch(e){} }

  // 4. Register & Kill Camera
  const handleFaceRegister = async () => {
    if (!faceImage || !studentId) { showToast('Capture face first', 'error'); return; }
    setRegistering(true)
    try {
      await api.post('/api/face/register', { student_id: studentId, image_base64: faceImage })
      if (stream) stream.getTracks().forEach(t => t.stop())
      setStream(null)
      if (videoRef.current) videoRef.current.srcObject = null
      showToast('Face registered successfully!', 'success')
      setShowFaceRegister(false)
      setFaceImage(null)
    } catch (error) {
      showToast('Registration failed', 'error')
    } finally {
      setRegistering(false)
    }
  }

  const downloadReport = async (format) => {
    if (!selectedClass || !studentId) { showToast('Select class first', 'error'); return; }
    try {
      const r = await api.get(`/api/reports/${format}`, { params: { student_id: studentId, class_id: selectedClass }, responseType: 'blob' })
      const url = window.URL.createObjectURL(new Blob([r.data]))
      const link = document.createElement('a'); link.href = url; link.setAttribute('download', `report.${format}`); document.body.appendChild(link); link.click(); link.remove();
      showToast('Downloaded Successfully')
    } catch (e) { showToast('Download failed', 'error') }
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans ${darkMode
      ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white'
      : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 text-gray-800'
      }`}>
       
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* Navbar */}
      <nav className={`${darkMode ? 'bg-gray-800/90 border-b border-gray-700' : 'bg-white/90 border-b border-white'} backdrop-blur-md sticky top-0 z-50`}>
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl shadow-lg ${darkMode ? 'bg-indigo-600' : 'bg-gradient-to-br from-indigo-500 to-purple-600'}`}>
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            </div>
            <div>
               <h1 className="text-xl font-bold tracking-tight">FaceGuard AI</h1>
               <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Student Portal</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <span className={`hidden md:block ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Welcome, <b>{user?.full_name}</b></span>
             <button onClick={toggleDarkMode} className={`p-2 rounded-xl ${darkMode ? 'bg-gray-700 text-yellow-400' : 'bg-gray-100 text-gray-600'}`}>{darkMode ? '🌙' : '☀️'}</button>
             <button onClick={logout} className="px-5 py-2 bg-red-500 text-white rounded-xl shadow-md hover:bg-red-600">Logout</button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="container mx-auto px-6 py-10 pb-20">
        <div className="py-6">
           <h2 className="text-3xl font-bold">Dashboard Overview</h2>
        </div>

        {/* Register Banner */}
        <div className={`p-8 rounded-3xl shadow-xl mb-8 flex flex-col md:flex-row justify-between items-center gap-6 border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-white'}`}>
          <div>
             <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">Biometric Registration</h3>
             <p className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Register your face ID for attendance.</p>
          </div>
          <button onClick={() => { setShowFaceRegister(true); setFaceImage(null); }} className="px-8 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 shadow-lg font-bold">📸 Setup Face ID</button>
        </div>

        {/* Filters */}
        <div className={`p-8 rounded-3xl shadow-xl mb-8 border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-white'}`}>
          <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
             <div className="w-full md:w-1/3">
                <label className="block font-semibold mb-2">Select Subject</label>
                <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} className={`w-full px-4 py-3 border rounded-xl outline-none ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50'}`}>
                  <option value="">-- Choose Class --</option>
                  {classes.map((cls) => (<option key={cls.id} value={cls.id}>{cls.name}</option>))}
                </select>
             </div>
             <div className="flex gap-3">
                <button onClick={() => downloadReport('pdf')} className="px-5 py-2.5 bg-red-50 text-red-600 rounded-xl font-bold border border-red-100">PDF</button>
                <button onClick={() => downloadReport('excel')} className="px-5 py-2.5 bg-green-50 text-green-600 rounded-xl font-bold border border-green-100">Excel</button>
             </div>
          </div>

          {loading ? (
            <div className="text-center py-12"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600 mx-auto"></div></div>
          ) : stats ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="rounded-2xl p-6 shadow-lg bg-gradient-to-br from-blue-500 to-indigo-600 text-white transform hover:-translate-y-2 transition-all">
                <p className="text-sm opacity-90 uppercase">Total Classes</p>
                <p className="text-4xl font-extrabold mt-2">{stats.total_classes}</p>
              </div>
              <div className="rounded-2xl p-6 shadow-lg bg-gradient-to-br from-emerald-500 to-green-600 text-white transform hover:-translate-y-2 transition-all">
                <p className="text-sm opacity-90 uppercase">Present</p>
                <p className="text-4xl font-extrabold mt-2">{stats.present_count}</p>
              </div>
              <div className="rounded-2xl p-6 shadow-lg bg-gradient-to-br from-rose-500 to-red-600 text-white transform hover:-translate-y-2 transition-all">
                <p className="text-sm opacity-90 uppercase">Absent</p>
                <p className="text-4xl font-extrabold mt-2">{stats.absent_count}</p>
              </div>
              <div className={`rounded-2xl p-6 shadow-lg text-white transform hover:-translate-y-2 transition-all ${stats.is_below_threshold ? 'bg-gradient-to-br from-orange-500 to-red-500' : 'bg-gradient-to-br from-violet-500 to-purple-600'}`}>
                <p className="text-sm opacity-90 uppercase">Attendance %</p>
                <p className="text-4xl font-extrabold mt-2">{stats.attendance_percentage.toFixed(1)}%</p>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 border-2 border-dashed rounded-2xl opacity-50">Select class to view stats</div>
          )}
        </div>

        {/* Alerts */}
        <div className={`p-8 rounded-3xl shadow-xl border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-white'}`}>
          <h3 className="text-xl font-bold mb-6">🔔 Notifications</h3>
          <div className="space-y-3">
            {alerts.map((alert) => (
               <div key={alert.id} className={`p-4 rounded-xl border-l-4 flex justify-between ${alert.alert_type === 'low_attendance' ? 'bg-yellow-50 border-yellow-500' : 'bg-blue-50 border-blue-500'} ${darkMode ? '!bg-opacity-10' : ''}`}>
                  <div><p className="font-bold">{alert.message}</p><p className="text-xs opacity-70">{new Date(alert.created_at).toLocaleString()}</p></div>
               </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- SCIFI FACE SCANNER MODAL --- */}
      {showFaceRegister && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-[100] p-4 animate-fade-in">
          <div className="w-full max-w-lg relative">
             
            {/* Modal Box */}
            <div className={`${darkMode ? 'bg-gray-900 border border-gray-700' : 'bg-white'} p-1 rounded-3xl shadow-2xl overflow-hidden`}>
                
                {/* Header */}
                <div className="relative p-6 text-center z-10">
                   <h2 className="text-2xl font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">System Scan</h2>
                   <p className="text-xs text-gray-500 tracking-[0.2em]">ALIGN FACE WITHIN FRAME</p>
                   <button onClick={() => { setShowFaceRegister(false); stopCamera(); }} className="absolute top-6 right-6 text-gray-400 hover:text-red-500">✕</button>
                </div>

                {/* Tech Camera Viewport */}
                <div className="relative aspect-[4/3] bg-black m-2 rounded-2xl overflow-hidden border-2 border-gray-800">
                    {/* Grid Overlay */}
                    <div className="absolute inset-0 pointer-events-none z-10 tech-grid opacity-30"></div>
                    
                    {/* Corner Brackets (HUD) */}
                    <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-cyan-500 z-20 opacity-80"></div>
                    <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-cyan-500 z-20 opacity-80"></div>
                    <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-cyan-500 z-20 opacity-80"></div>
                    <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-cyan-500 z-20 opacity-80"></div>

                    {/* Face Target Frame */}
                    <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                       <div className="w-48 h-64 border-2 border-dashed border-cyan-500/50 rounded-[3rem]"></div>
                    </div>

                    {/* Camera Feed */}
                    {cameraLoading ? (
                       <div className="w-full h-full flex items-center justify-center text-cyan-400 font-mono animate-pulse">INITIALIZING OPTICS...</div>
                    ) : cameraError ? (
                       <div className="w-full h-full flex items-center justify-center text-red-500 font-mono">ERROR: NO SIGNAL</div>
                    ) : faceImage ? (
                       <img src={faceImage} className="w-full h-full object-cover" />
                    ) : (
                       <>
                         <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover scale-x-[-1]" />
                         {/* Scanning Laser */}
                         <div className="absolute left-0 right-0 h-1 bg-cyan-400 z-20 animate-scanner shadow-[0_0_20px_rgba(34,211,238,1)]"></div>
                       </>
                    )}
                </div>

                {/* Controls */}
                <div className="p-6">
                    {!faceImage ? (
                        <button onClick={handleCapture} disabled={cameraLoading} className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl tracking-widest shadow-[0_0_15px_rgba(8,145,178,0.5)] transition-all">
                           INITIATE CAPTURE
                        </button>
                    ) : (
                        <div className="flex gap-4">
                           <button onClick={() => { setFaceImage(null); startCamera(); }} className="flex-1 py-4 bg-gray-700 text-gray-300 font-bold rounded-xl hover:bg-gray-600">RETRY</button>
                           <button onClick={handleFaceRegister} disabled={registering} className="flex-1 py-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-500 shadow-[0_0_15px_rgba(22,163,74,0.5)]">
                              {registering ? 'PROCESSING...' : 'CONFIRM ID'}
                           </button>
                        </div>
                    )}
                </div>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default StudentDashboard