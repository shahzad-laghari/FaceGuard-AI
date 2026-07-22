// import React, { useState, useEffect, useRef } from 'react'
// import { useAuth } from '../context/AuthContext'
// import { useTheme } from '../context/ThemeContext'
// import api from '../services/api'

// function TeacherDashboard() {
//   const { user, logout } = useAuth()
//   const { darkMode, toggleDarkMode } = useTheme()
//   const [classes, setClasses] = useState([])
//   const [selectedClass, setSelectedClass] = useState('')
//   const [isSessionActive, setIsSessionActive] = useState(false)
//   const [recognitionStatus, setRecognitionStatus] = useState('')
//   const [classStats, setClassStats] = useState([])
//   const [showStats, setShowStats] = useState(false)
//   const videoRef = useRef(null)
//   const canvasRef = useRef(null)
//   const streamRef = useRef(null)
//   const intervalRef = useRef(null)

//   useEffect(() => {
//     loadClasses()
//     return () => {
//       stopSession()
//     }
//   }, [])

//   useEffect(() => {
//     if (selectedClass && showStats) {
//       loadClassStats()
//     }
//   }, [selectedClass, showStats])

//   const loadClasses = async () => {
//     try {
//       const response = await api.get('/api/classes')
//       console.log('Classes loaded:', response.data)
//       const loadedClasses = response.data || []
//       setClasses(loadedClasses)
      
//       if (loadedClasses.length === 0) {
//         console.warn('No classes found. This could mean:')
//         console.warn('1. No classes have been created yet')
//         console.warn('2. No classes are assigned to this teacher')
//         console.warn('3. Teacher record might be missing - contact admin')
//       }
//     } catch (error) {
//       console.error('Error loading classes:', error)
//       console.error('Error details:', error.response?.data)
//       setClasses([]) // Set empty array on error
      
//       // Show user-friendly error
//       if (error.response?.status === 401) {
//         alert('Session expired. Please login again.')
//       } else if (error.response?.status === 403) {
//         alert('You do not have permission to view classes.')
//       }
//     }
//   }

//   const loadClassStats = async () => {
//     if (!selectedClass) return
//     try {
//       const response = await api.get(`/api/attendance/class/${selectedClass}/stats`)
//       setClassStats(response.data)
//     } catch (error) {
//       console.error('Error loading class stats:', error)
//     }
//   }

//   const startSession = async () => {
//     if (!selectedClass) {
//       alert('Please select a class')
//       return
//     }

//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({ video: true })
//       streamRef.current = stream
//       if (videoRef.current) {
//         videoRef.current.srcObject = stream
//       }
//       setIsSessionActive(true)

//       intervalRef.current = setInterval(() => {
//         captureAndRecognize()
//       }, 3000)
//     } catch (error) {
//       alert('Could not access camera. Please check permissions.')
//     }
//   }

//   const stopSession = () => {
//     if (intervalRef.current) {
//       clearInterval(intervalRef.current)
//       intervalRef.current = null
//     }

//     if (streamRef.current) {
//       streamRef.current.getTracks().forEach(track => track.stop())
//       streamRef.current = null
//     }

//     setIsSessionActive(false)
//     setRecognitionStatus('')
//   }

//   const captureAndRecognize = async () => {
//     if (!videoRef.current || !canvasRef.current) return

//     const video = videoRef.current
//     const canvas = canvasRef.current
//     const ctx = canvas.getContext('2d')

//     canvas.width = video.videoWidth
//     canvas.height = video.videoHeight
//     ctx.drawImage(video, 0, 0)

//     const imageBase64 = canvas.toDataURL('image/jpeg')

//     try {
//       const response = await api.post('/api/face/recognize', {
//         image_base64: imageBase64,
//         class_id: selectedClass
//       })

//       const result = response.data
//       if (result.student_id) {
//         setRecognitionStatus(`✓ ${result.message}`)
//         // Refresh stats if showing
//         if (showStats) {
//           loadClassStats()
//         }
//       } else {
//         setRecognitionStatus(`⚠ ${result.message}`)
//       }
//     } catch (error) {
//       setRecognitionStatus('Error recognizing face')
//     }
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
//                 <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Teacher Dashboard</p>
//               </div>
//             </div>
//             <div className="flex items-center gap-4">
//               <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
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
//             Attendance Session
//           </h2>
//           <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//             Start face recognition session to mark attendance automatically
//           </p>
//         </div>
//       </div>

//       <div className="container mx-auto px-6 pb-12">
//         <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-8 rounded-2xl shadow-2xl mb-6 border ${
//           darkMode ? 'border-gray-700' : 'border-gray-200'
//         }`}>
//           <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${
//             darkMode 
//               ? 'from-indigo-400 to-purple-400' 
//               : 'from-indigo-600 to-purple-600'
//           } bg-clip-text text-transparent`}>Start Attendance Session</h3>
          
//           <div className="mb-6">
//             <label className={`block font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Select Class</label>
//             <select
//               value={selectedClass}
//               onChange={(e) => {
//                 setSelectedClass(e.target.value)
//                 if (isSessionActive) {
//                   stopSession()
//                 }
//               }}
//               disabled={isSessionActive}
//               className={`w-full px-4 py-3 border rounded-xl transition-all ${
//                 darkMode 
//                   ? 'bg-gray-700 border-gray-600 text-white' 
//                   : 'bg-white border-gray-300'
//               }`}
//             >
//               <option value="">Select a class</option>
//               {classes && classes.length > 0 ? (
//                 classes.map((cls) => (
//                   <option key={cls.id} value={cls.id}>
//                     {cls.name} ({cls.code})
//                   </option>
//                 ))
//               ) : (
//                 <option value="" disabled>No classes available - Create a class first</option>
//               )}
//             </select>
//             {classes.length === 0 && (
//               <p className={`text-sm mt-2 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>
//                 ⚠️ No classes found. Please ask admin to create a class for you.
//               </p>
//             )}
//           </div>

//           <div className="mb-6">
//             <video
//               ref={videoRef}
//               autoPlay
//               playsInline
//               className={isSessionActive ? `w-full max-w-2xl rounded-xl border-2 shadow-2xl ${
//                 darkMode ? 'border-indigo-500' : 'border-blue-500'
//               }` : 'hidden'}
//             />
//             <canvas ref={canvasRef} className="hidden" />
//           </div>

//           <div className="flex gap-4 mb-6">
//             {!isSessionActive ? (
//               <button
//                 onClick={startSession}
//                 disabled={!selectedClass}
//                 className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 shadow-lg font-semibold"
//               >
//                 🎥 Start Session
//               </button>
//             ) : (
//               <button
//                 onClick={stopSession}
//                 className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl hover:from-red-700 hover:to-red-800 transition-all transform hover:scale-105 shadow-lg font-semibold"
//               >
//                 ⏹️ Stop Session
//               </button>
//             )}
//             <button
//               onClick={() => {
//                 setShowStats(!showStats)
//                 if (!showStats && selectedClass) {
//                   loadClassStats()
//                 }
//               }}
//               className="px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all transform hover:scale-105 shadow-lg font-semibold"
//             >
//               📊 {showStats ? 'Hide' : 'View'} Class Stats
//             </button>
//           </div>

//           {recognitionStatus && (
//             <div className={`p-4 rounded-xl border-2 ${
//               recognitionStatus.includes('✓') 
//                 ? darkMode 
//                   ? 'bg-green-900/50 border-green-500 text-green-300' 
//                   : 'bg-green-100 border-green-500 text-green-800'
//                 : darkMode
//                   ? 'bg-yellow-900/50 border-yellow-500 text-yellow-300'
//                   : 'bg-yellow-100 border-yellow-500 text-yellow-800'
//             }`}>
//               <p className="font-semibold">{recognitionStatus}</p>
//             </div>
//           )}
//         </div>

//         {showStats && selectedClass && (
//           <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-8 rounded-2xl shadow-2xl border ${
//             darkMode ? 'border-gray-700' : 'border-gray-200'
//           }`}>
//             <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${
//               darkMode 
//                 ? 'from-green-400 to-emerald-400' 
//                 : 'from-green-600 to-emerald-600'
//             } bg-clip-text text-transparent`}>Class Attendance Statistics</h3>
//             {classStats.length === 0 ? (
//               <p className="text-gray-600">No attendance data yet</p>
//             ) : (
//               <div className="overflow-x-auto">
//                 <table className={`w-full border-collapse rounded-xl overflow-hidden ${
//                   darkMode ? 'bg-gray-700/50' : 'bg-white'
//                 }`}>
//                   <thead>
//                     <tr className={darkMode ? 'bg-gray-700' : 'bg-gray-100'}>
//                       <th className={`border ${darkMode ? 'border-gray-600' : 'border-gray-300'} px-4 py-3 ${darkMode ? 'text-gray-300' : 'text-gray-800'} font-semibold`}>Student ID</th>
//                       <th className={`border ${darkMode ? 'border-gray-600' : 'border-gray-300'} px-4 py-3 ${darkMode ? 'text-gray-300' : 'text-gray-800'} font-semibold`}>Total Classes</th>
//                       <th className={`border ${darkMode ? 'border-gray-600' : 'border-gray-300'} px-4 py-3 ${darkMode ? 'text-gray-300' : 'text-gray-800'} font-semibold`}>Present</th>
//                       <th className={`border ${darkMode ? 'border-gray-600' : 'border-gray-300'} px-4 py-3 ${darkMode ? 'text-gray-300' : 'text-gray-800'} font-semibold`}>Absent</th>
//                       <th className={`border ${darkMode ? 'border-gray-600' : 'border-gray-300'} px-4 py-3 ${darkMode ? 'text-gray-300' : 'text-gray-800'} font-semibold`}>Attendance %</th>
//                       <th className={`border ${darkMode ? 'border-gray-600' : 'border-gray-300'} px-4 py-3 ${darkMode ? 'text-gray-300' : 'text-gray-800'} font-semibold`}>Status</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {classStats.map((stat, index) => (
//                       <tr key={index} className={`${stat.is_below_threshold ? darkMode ? 'bg-red-900/30' : 'bg-red-50' : ''} hover:bg-opacity-80 transition-all`}>
//                         <td className={`border ${darkMode ? 'border-gray-600' : 'border-gray-300'} px-4 py-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stat.student_id}</td>
//                         <td className={`border ${darkMode ? 'border-gray-600' : 'border-gray-300'} px-4 py-3 text-center ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>{stat.total_classes}</td>
//                         <td className={`border ${darkMode ? 'border-gray-600' : 'border-gray-300'} px-4 py-3 text-center text-green-600 font-semibold`}>{stat.present_count}</td>
//                         <td className={`border ${darkMode ? 'border-gray-600' : 'border-gray-300'} px-4 py-3 text-center text-red-600 font-semibold`}>{stat.absent_count}</td>
//                         <td className={`border ${darkMode ? 'border-gray-600' : 'border-gray-300'} px-4 py-3 text-center font-bold ${
//                           stat.is_below_threshold ? 'text-red-600' : 'text-green-600'
//                         }`}>
//                           {stat.attendance_percentage.toFixed(1)}%
//                         </td>
//                         <td className={`border ${darkMode ? 'border-gray-600' : 'border-gray-300'} px-4 py-3 text-center`}>
//                           {stat.is_below_threshold ? (
//                             <span className="text-red-600 font-semibold">⚠ Below 75%</span>
//                           ) : (
//                             <span className="text-green-600 font-semibold">✓ Good</span>
//                           )}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// export default TeacherDashboard





// import React, { useState, useEffect, useRef } from 'react'
// import { useAuth } from '../context/AuthContext'
// import { useTheme } from '../context/ThemeContext'
// import api from '../services/api'

// function TeacherDashboard() {
//   const { user, logout } = useAuth()
//   const { darkMode, toggleDarkMode } = useTheme()
//   const [classes, setClasses] = useState([])
//   const [selectedClass, setSelectedClass] = useState('')
//   const [isSessionActive, setIsSessionActive] = useState(false)
//   const [recognitionStatus, setRecognitionStatus] = useState('')
//   const [classStats, setClassStats] = useState([])
//   const [showStats, setShowStats] = useState(false)
//   const videoRef = useRef(null)
//   const canvasRef = useRef(null)
//   const streamRef = useRef(null)
//   const intervalRef = useRef(null)

//   useEffect(() => {
//     loadClasses()
//     return () => {
//       stopSession()
//     }
//   }, [])

//   useEffect(() => {
//     if (selectedClass && showStats) {
//       loadClassStats()
//     }
//   }, [selectedClass, showStats])

//   const loadClasses = async () => {
//     try {
//       const response = await api.get('/api/classes')
//       console.log('Classes loaded:', response.data)
//       const loadedClasses = response.data || []
//       setClasses(loadedClasses)
     
//       if (loadedClasses.length === 0) {
//         console.warn('No classes found. This could mean:')
//         console.warn('1. No classes have been created yet')
//         console.warn('2. No classes are assigned to this teacher')
//         console.warn('3. Teacher record might be missing - contact admin')
//       }
//     } catch (error) {
//       console.error('Error loading classes:', error)
//       console.error('Error details:', error.response?.data)
//       setClasses([])
     
//       if (error.response?.status === 401) {
//         alert('Session expired. Please login again.')
//       } else if (error.response?.status === 403) {
//         alert('You do not have permission to view classes.')
//       }
//     }
//   }

//   const loadClassStats = async () => {
//     if (!selectedClass) return
//     try {
//       const response = await api.get(`/api/attendance/class/${selectedClass}/stats`)
//       setClassStats(response.data)
//     } catch (error) {
//       console.error('Error loading class stats:', error)
//     }
//   }

//   const startSession = async () => {
//     if (!selectedClass) {
//       alert('Please select a class')
//       return
//     }
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({ video: true })
//       streamRef.current = stream
//       if (videoRef.current) {
//         videoRef.current.srcObject = stream
//       }
//       setIsSessionActive(true)
//       intervalRef.current = setInterval(() => {
//         captureAndRecognize()
//       }, 3000)
//     } catch (error) {
//       alert('Could not access camera. Please check permissions.')
//     }
//   }

//   const stopSession = () => {
//     if (intervalRef.current) {
//       clearInterval(intervalRef.current)
//       intervalRef.current = null
//     }
//     if (streamRef.current) {
//       streamRef.current.getTracks().forEach(track => track.stop())
//       streamRef.current = null
//     }
//     setIsSessionActive(false)
//     setRecognitionStatus('')
//   }

//   const captureAndRecognize = async () => {
//     if (!videoRef.current || !canvasRef.current) return
//     const video = videoRef.current
//     const canvas = canvasRef.current
//     const ctx = canvas.getContext('2d')
//     canvas.width = video.videoWidth
//     canvas.height = video.videoHeight
//     ctx.drawImage(video, 0, 0)
//     const imageBase64 = canvas.toDataURL('image/jpeg')
//     try {
//       const response = await api.post('/api/face/recognize', {
//         image_base64: imageBase64,
//         class_id: selectedClass
//       })
//       const result = response.data
//       if (result.student_id) {
//         setRecognitionStatus(`✓ ${result.message}`)
//         if (showStats) {
//           loadClassStats()
//         }
//       } else {
//         setRecognitionStatus(`⚠ ${result.message}`)
//       }
//     } catch (error) {
//       setRecognitionStatus('Error recognizing face')
//     }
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
//                 <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Teacher Dashboard</p>
//               </div>
//             </div>
//             <div className="flex items-center gap-4">
//               <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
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
//             Attendance Session
//           </h2>
//           <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//             Start face recognition session to mark attendance automatically
//           </p>
//         </div>
//       </div>

//       <div className="container mx-auto px-6 pb-12">
//         <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-8 rounded-2xl shadow-2xl mb-6 border ${
//           darkMode ? 'border-gray-700' : 'border-gray-200'
//         }`}>
//           <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${
//             darkMode
//               ? 'from-indigo-400 to-purple-400'
//               : 'from-indigo-600 to-purple-600'
//           } bg-clip-text text-transparent`}>Start Attendance Session</h3>
         
//           <div className="mb-8">
//             <label className={`block font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Select Class</label>
//             {classes.length > 0 ? (
//               <select
//                 value={selectedClass}
//                 onChange={(e) => {
//                   setSelectedClass(e.target.value)
//                   if (isSessionActive) {
//                     stopSession()
//                   }
//                 }}
//                 disabled={isSessionActive}
//                 className={`w-full px-4 py-3 border rounded-xl transition-all ${
//                   darkMode
//                     ? 'bg-gray-700 border-gray-600 text-white'
//                     : 'bg-white border-gray-300'
//                 }`}
//               >
//                 <option value="">Select a class</option>
//                 {classes.map((cls) => (
//                   <option key={cls.id} value={cls.id}>
//                     {cls.name} ({cls.code})
//                   </option>
//                 ))}
//               </select>
//             ) : (
//               <div className={`text-center py-12 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-gray-100'}`}>
//                 <svg className="w-20 h-20 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                 </svg>
//                 <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>No Classes Assigned</h3>
//                 <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
//                   ⚠️ Ask admin to create and assign a class to you.
//                 </p>
//               </div>
//             )}
//           </div>

//           <div className="mb-8 relative">
//             <div className="relative inline-block">
//               <video
//                 ref={videoRef}
//                 autoPlay
//                 playsInline
//                 className={`w-full max-w-2xl rounded-xl shadow-2xl ${isSessionActive ? 'border-4 border-indigo-500' : 'hidden'}`}
//               />
//               {isSessionActive && (
//                 <>
//                   <div className="absolute inset-0 rounded-xl pointer-events-none border-4 border-indigo-500 animate-ping"></div>
//                   <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-6 py-3 rounded-full text-lg font-semibold">
//                     🔍 Scanning for faces...
//                   </div>
//                 </>
//               )}
//             </div>
//             <canvas ref={canvasRef} className="hidden" />
//           </div>

//           <div className="flex gap-4 mb-6">
//             {!isSessionActive ? (
//               <button
//                 onClick={startSession}
//                 disabled={!selectedClass}
//                 className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 shadow-lg font-semibold"
//               >
//                 🎥 Start Session
//               </button>
//             ) : (
//               <button
//                 onClick={stopSession}
//                 className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl hover:from-red-700 hover:to-red-800 transition-all transform hover:scale-105 shadow-lg font-semibold"
//               >
//                 ⏹️ Stop Session
//               </button>
//             )}
//             <button
//               onClick={() => {
//                 setShowStats(!showStats)
//                 if (!showStats && selectedClass) {
//                   loadClassStats()
//                 }
//               }}
//               className="px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all transform hover:scale-105 shadow-lg font-semibold"
//             >
//               📊 {showStats ? 'Hide' : 'View'} Class Stats
//             </button>
//           </div>

//           {recognitionStatus && (
//             <div className={`p-4 rounded-xl border-2 ${
//               recognitionStatus.includes('✓')
//                 ? darkMode
//                   ? 'bg-green-900/50 border-green-500 text-green-300'
//                   : 'bg-green-100 border-green-500 text-green-800'
//                 : darkMode
//                   ? 'bg-yellow-900/50 border-yellow-500 text-yellow-300'
//                   : 'bg-yellow-100 border-yellow-500 text-yellow-800'
//             }`}>
//               <p className="font-semibold text-lg">{recognitionStatus}</p>
//             </div>
//           )}
//         </div>

//         {showStats && selectedClass && (
//           <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-8 rounded-2xl shadow-2xl border ${
//             darkMode ? 'border-gray-700' : 'border-gray-200'
//           }`}>
//             <h3 className={`text-2xl font-bold mb-8 bg-gradient-to-r ${
//               darkMode
//                 ? 'from-green-400 to-emerald-400'
//                 : 'from-green-600 to-emerald-600'
//             } bg-clip-text text-transparent`}>Class Attendance Statistics</h3>

//             {classStats.length === 0 ? (
//               <div className="text-center py-16">
//                 <svg className="w-24 h-24 mx-auto text-gray-400 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
//                 </svg>
//                 <h4 className={`text-2xl font-bold mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>No Attendance Data Yet</h4>
//                 <p className={`${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
//                   Start an attendance session to track student presence! 🚀
//                 </p>
//               </div>
//             ) : (
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {classStats.map((stat) => (
//                   <div
//                     key={stat.student_id}
//                     className={`p-6 rounded-2xl shadow-xl ${
//                       darkMode
//                         ? 'bg-gray-700/50 border border-gray-600'
//                         : 'bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200'
//                     }`}
//                   >
//                     <h4 className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
//                       Student ID: {stat.student_id}
//                     </h4>
//                     <div className="space-y-3">
//                       <div className="flex justify-between text-sm">
//                         <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Attendance</span>
//                         <span className={`font-bold ${stat.is_below_threshold ? 'text-red-500' : 'text-green-500'}`}>
//                           {stat.attendance_percentage.toFixed(1)}%
//                         </span>
//                       </div>
//                       <div className="w-full bg-gray-300 dark:bg-gray-600 rounded-full h-5 overflow-hidden">
//                         <div
//                           className={`h-full rounded-full transition-all duration-700 ${
//                             stat.is_below_threshold ? 'bg-gradient-to-r from-red-500 to-red-600' : 'bg-gradient-to-r from-green-500 to-emerald-600'
//                           }`}
//                           style={{ width: `${stat.attendance_percentage}%` }}
//                         ></div>
//                       </div>
//                       <div className="flex justify-between text-sm">
//                         <span className="text-green-600 font-semibold">Present: {stat.present_count}</span>
//                         <span className="text-red-600 font-semibold">Absent: {stat.absent_count}</span>
//                       </div>
//                       <div className="text-right text-xs">
//                         <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
//                           Total Classes: {stat.total_classes}
//                         </span>
//                       </div>
//                       {stat.is_below_threshold && (
//                         <p className="text-red-500 font-semibold mt-3 text-center">⚠️ Below 75% - Action Needed</p>
//                       )}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// export default TeacherDashboard



// import React, { useState, useEffect, useRef } from 'react'
// import { useAuth } from '../context/AuthContext'
// import { useTheme } from '../context/ThemeContext'
// import api from '../services/api'
// import {
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ReferenceLine,
//   Cell,
//   LabelList,
// } from 'recharts'

// function TeacherDashboard() {
//   const { user, logout } = useAuth()
//   const { darkMode, toggleDarkMode } = useTheme()
//   const [classes, setClasses] = useState([])
//   const [selectedClass, setSelectedClass] = useState('')
//   const [isSessionActive, setIsSessionActive] = useState(false)
//   const [recognitionStatus, setRecognitionStatus] = useState('')
//   const [classStats, setClassStats] = useState([])
//   const [totalStudents, setTotalStudents] = useState(0)
//   const [showStats, setShowStats] = useState(false)
//   const [recognizedStudents, setRecognizedStudents] = useState(new Set())

//   const videoRef = useRef(null)
//   const canvasRef = useRef(null)
//   const streamRef = useRef(null)
//   const intervalRef = useRef(null)

//   useEffect(() => {
//     loadClasses()
//     return () => {
//       stopSession()
//     }
//   }, [])

//   useEffect(() => {
//     if (selectedClass) {
//       loadClassStats()
//     } else {
//       setClassStats([])
//       setTotalStudents(0)
//     }
//   }, [selectedClass])

//   const loadClasses = async () => {
//     try {
//       const response = await api.get('/api/classes')
//       const loadedClasses = response.data || []
//       setClasses(loadedClasses)
//     } catch (error) {
//       console.error('Error loading classes:', error)
//       setClasses([])
//       if (error.response?.status === 401) {
//         alert('Session expired. Please login again.')
//       }
//     }
//   }

//   const loadClassStats = async () => {
//     if (!selectedClass) return
//     try {
//       const response = await api.get(`/api/attendance/class/${selectedClass}/stats`)
//       const stats = response.data || []
//       setClassStats(stats)
//       setTotalStudents(stats.length)
//     } catch (error) {
//       console.error('Error loading class stats:', error)
//       setClassStats([])
//       setTotalStudents(0)
//     }
//   }

//   const startSession = async () => {
//     if (!selectedClass) {
//       alert('Please select a class')
//       return
//     }
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({ video: true })
//       streamRef.current = stream
//       if (videoRef.current) {
//         videoRef.current.srcObject = stream
//       }
//       setIsSessionActive(true)
//       setRecognizedStudents(new Set())
//       setRecognitionStatus('Camera active – Position faces in frame')
//       intervalRef.current = setInterval(() => {
//         captureAndRecognize()
//       }, 3000)
//     } catch (error) {
//       alert('Could not access camera. Please check permissions.')
//     }
//   }

//   const stopSession = () => {
//     if (intervalRef.current) {
//       clearInterval(intervalRef.current)
//       intervalRef.current = null
//     }
//     if (streamRef.current) {
//       streamRef.current.getTracks().forEach(track => track.stop())
//       streamRef.current = null
//     }
//     setIsSessionActive(false)
//     setRecognitionStatus('')
//   }

//   const captureAndRecognize = async () => {
//     if (!videoRef.current || !canvasRef.current) return
//     const video = videoRef.current
//     const canvas = canvasRef.current
//     const ctx = canvas.getContext('2d')
//     canvas.width = video.videoWidth
//     canvas.height = video.videoHeight
//     ctx.drawImage(video, 0, 0)
//     const imageBase64 = canvas.toDataURL('image/jpeg')

//     setRecognitionStatus('🔍 Scanning for faces...')

//     try {
//       const response = await api.post('/api/face/recognize', {
//         image_base64: imageBase64,
//         class_id: selectedClass
//       })
//       const result = response.data

//       if (result.student_id) {
//         const wasNew = !recognizedStudents.has(result.student_id)
//         setRecognizedStudents(prev => new Set(prev).add(result.student_id))
//         setRecognitionStatus(`✓ ${wasNew ? 'New student marked' : 'Already marked'} – ${result.message}`)
//         if (showStats) loadClassStats()
//       } else {
//         setRecognitionStatus(`⚠ ${result.message}`)
//       }
//     } catch (error) {
//       setRecognitionStatus('❌ Recognition error – try again')
//     }
//   }

//   // Professional Chart Data (sorted lowest to highest)
//   const chartData = [...classStats]
//     .sort((a, b) => a.attendance_percentage - b.attendance_percentage)
//     .map(stat => ({
//       student: stat.student_id,
//       attendance: parseFloat(stat.attendance_percentage.toFixed(1)),
//       isLow: stat.is_below_threshold,
//     }))

//   // Calculations
//   const avgAttendance = totalStudents > 0
//     ? (classStats.reduce((acc, s) => acc + s.attendance_percentage, 0) / totalStudents).toFixed(1)
//     : 0
//   const lowCount = classStats.filter(s => s.is_below_threshold).length

//   return (
//     <div className={`min-h-screen transition-colors duration-300 ${
//       darkMode
//         ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'
//         : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
//     }`}>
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
//                 <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Teacher Dashboard</p>
//               </div>
//             </div>
//             <div className="flex items-center gap-4">
//               <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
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
//             Attendance Session
//           </h2>
//           <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//             Start face recognition session to mark attendance automatically
//           </p>
//         </div>
//       </div>

//       <div className="container mx-auto px-6 pb-12">
//         {/* Session Card */}
//         <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-8 rounded-2xl shadow-2xl mb-6 border ${
//           darkMode ? 'border-gray-700' : 'border-gray-200'
//         }`}>
//           <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${
//             darkMode
//               ? 'from-indigo-400 to-purple-400'
//               : 'from-indigo-600 to-purple-600'
//           } bg-clip-text text-transparent`}>Start Attendance Session</h3>

//           {/* Class Select */}
//           <div className="mb-8">
//             <label className={`block font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Select Class</label>
//             {classes.length > 0 ? (
//               <select
//                 value={selectedClass}
//                 onChange={(e) => {
//                   setSelectedClass(e.target.value)
//                   if (isSessionActive) stopSession()
//                 }}
//                 disabled={isSessionActive}
//                 className={`w-full px-4 py-3 border rounded-xl transition-all ${
//                   darkMode
//                     ? 'bg-gray-700 border-gray-600 text-white'
//                     : 'bg-white border-gray-300'
//                 }`}
//               >
//                 <option value="">Select a class</option>
//                 {classes.map((cls) => (
//                   <option key={cls.id} value={cls.id}>
//                     {cls.name} ({cls.code})
//                   </option>
//                 ))}
//               </select>
//             ) : (
//               <div className={`p-10 rounded-xl text-center ${darkMode ? 'bg-gray-700/50 border border-gray-600' : 'bg-yellow-50 border border-yellow-300'}`}>
//                 <svg className="w-20 h-20 mx-auto mb-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
//                 </svg>
//                 <h3 className="text-2xl font-bold mb-3">No Classes Assigned</h3>
//                 <p className="text-lg">Contact your administrator to create and assign classes.</p>
//               </div>
//             )}
//           </div>

//           {/* Live Counter */}
//           {isSessionActive && (
//             <div className="text-center mb-8">
//               <p className={`text-2xl font-bold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
//                 Students recognized this session:{' '}
//                 <span className={`text-4xl ${recognizedStudents.size === totalStudents ? 'text-green-500' : 'text-indigo-500'}`}>
//                   {recognizedStudents.size}
//                 </span>
//                 {totalStudents > 0 && <span className="text-xl"> / {totalStudents}</span>}
//               </p>
//             </div>
//           )}

//           {/* Video Feed */}
//           <div className="relative mx-auto mb-8 max-w-2xl">
//             <video
//               ref={videoRef}
//               autoPlay
//               playsInline
//               muted
//               className={`w-full rounded-xl shadow-2xl ${isSessionActive ? '' : 'hidden'}`}
//             />
//             {isSessionActive && (
//               <>
//                 <div className="absolute inset-0 rounded-xl pointer-events-none animate-ping border-4 border-indigo-400 opacity-60" />
//                 <div className="absolute inset-0 rounded-xl pointer-events-none border-4 border-indigo-500" />
//                 <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-6 py-3 rounded-full text-lg font-semibold">
//                   {recognitionStatus || 'Camera active'}
//                 </div>
//               </>
//             )}
//             <canvas ref={canvasRef} className="hidden" />
//           </div>

//           {/* Buttons */}
//           <div className="flex flex-wrap gap-4 justify-center">
//             {!isSessionActive ? (
//               <button
//                 onClick={startSession}
//                 disabled={!selectedClass}
//                 className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 shadow-lg font-semibold text-lg"
//               >
//                 🎥 Start Session
//               </button>
//             ) : (
//               <button
//                 onClick={stopSession}
//                 className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl hover:from-red-700 hover:to-red-800 transition-all transform hover:scale-105 shadow-lg font-semibold text-lg"
//               >
//                 ⏹️ Stop Session
//               </button>
//             )}
//             <button
//               onClick={() => setShowStats(!showStats)}
//               className="px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all transform hover:scale-105 shadow-lg font-semibold text-lg"
//             >
//               📊 {showStats ? 'Hide' : 'View'} Class Stats
//             </button>
//           </div>
//         </div>

//         {/* Stats Section with Professional Chart */}
//         {showStats && selectedClass && (
//           <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-8 rounded-2xl shadow-2xl border ${
//             darkMode ? 'border-gray-700' : 'border-gray-200'
//           }`}>
//             <h3 className={`text-2xl font-bold mb-8 bg-gradient-to-r ${
//               darkMode
//                 ? 'from-green-400 to-emerald-400'
//                 : 'from-green-600 to-emerald-600'
//             } bg-clip-text text-transparent`}>Class Attendance Statistics</h3>

//             {classStats.length === 0 ? (
//               <div className="text-center py-16">
//                 <svg className="w-32 h-32 mx-auto mb-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2" />
//                 </svg>
//                 <h4 className="text-3xl font-bold mb-4">No Attendance Records Yet</h4>
//                 <p className="text-xl">Start a session to begin recording attendance automatically.</p>
//               </div>
//             ) : (
//               <>
//                 {/* Summary Cards */}
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
//                   <div className="p-6 rounded-2xl shadow-xl text-white bg-gradient-to-br from-blue-500 to-indigo-600">
//                     <h4 className="text-lg opacity-90">Total Students</h4>
//                     <p className="text-4xl font-bold mt-3">{totalStudents}</p>
//                   </div>
//                   <div className="p-6 rounded-2xl shadow-xl text-white bg-gradient-to-br from-green-500 to-emerald-600">
//                     <h4 className="text-lg opacity-90">Average Attendance</h4>
//                     <p className="text-4xl font-bold mt-3">{avgAttendance}%</p>
//                   </div>
//                   <div className="p-6 rounded-2xl shadow-xl text-white bg-gradient-to-br from-red-500 to-pink-600">
//                     <h4 className="text-lg opacity-90">Below 75%</h4>
//                     <p className="text-4xl font-bold mt-3">{lowCount}</p>
//                   </div>
//                 </div>

//                 {/* Professional Bar Chart */}
//                 <div className={`${darkMode ? 'bg-gray-900/50' : 'bg-gray-50'} p-8 rounded-2xl`}>
//                   <h4 className={`text-xl font-semibold mb-6 text-center ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
//                     Attendance Overview (Lowest → Highest)
//                   </h4>
//                   <ResponsiveContainer width="100%" height={Math.max(500, chartData.length * 50)}>
//                     <BarChart data={chartData} margin={{ top: 40, right: 30, left: 40, bottom: 80 }}>
//                       <defs>
//                         <linearGradient id="gradientGood" x1="0" y1="0" x2="0" y2="1">
//                           <stop offset="0%" stopColor="#22c55e" stopOpacity={0.9}/>
//                           <stop offset="100%" stopColor="#22c55e" stopOpacity={0.3}/>
//                         </linearGradient>
//                         <linearGradient id="gradientLow" x1="0" y1="0" x2="0" y2="1">
//                           <stop offset="0%" stopColor="#ef4444" stopOpacity={0.9}/>
//                           <stop offset="100%" stopColor="#ef4444" stopOpacity={0.3}/>
//                         </linearGradient>
//                       </defs>
//                       <CartesianGrid strokeDasharray="4 4" stroke={darkMode ? '#374151' : '#e5e7eb'} />
//                       <XAxis 
//                         dataKey="student" 
//                         angle={-45} 
//                         textAnchor="end" 
//                         height={100}
//                         tick={{ fill: darkMode ? '#e5e7eb' : '#374151', fontSize: 13 }}
//                       />
//                       <YAxis 
//                         domain={[0, 100]} 
//                         label={{ value: 'Attendance %', angle: -90, position: 'insideLeft', style: { fill: darkMode ? '#e5e7eb' : '#374151' } }}
//                         tick={{ fill: darkMode ? '#e5e7eb' : '#374151' }}
//                       />
//                       <Tooltip
//                         contentStyle={{ 
//                           backgroundColor: darkMode ? '#1f2937' : '#ffffff', 
//                           border: 'none', 
//                           borderRadius: '12px',
//                           boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
//                         }}
//                         formatter={(value) => `${value}%`}
//                         labelStyle={{ color: darkMode ? '#e5e7eb' : '#374151', fontWeight: 'bold' }}
//                       />
//                       <Legend verticalAlign="top" height={40} />
//                       <ReferenceLine y={75} label="75% Threshold" stroke="#f59e0b" strokeDasharray="6 6" />
//                       <ReferenceLine y={avgAttendance} label={`Average: ${avgAttendance}%`} stroke="#3b82f6" strokeDasharray="4 4" />
//                       <Bar dataKey="attendance" radius={[8, 8, 0, 0]} animationDuration={1500}>
//                         <LabelList 
//                           dataKey="attendance" 
//                           position="top" 
//                           formatter={(val) => `${val}%`} 
//                           style={{ fill: darkMode ? '#e5e7eb' : '#1f2937', fontWeight: 'bold', fontSize: 14 }} 
//                         />
//                         {chartData.map((entry, index) => (
//                           <Cell key={`cell-${index}`} fill={entry.isLow ? 'url(#gradientLow)' : 'url(#gradientGood)'} />
//                         ))}
//                       </Bar>
//                     </BarChart>
//                   </ResponsiveContainer>
//                 </div>
//               </>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// export default TeacherDashboard






import React, { useState, useEffect, useRef } from 'react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import api from '../services/api'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  Cell,
  LabelList,
} from 'recharts'

// --- CUSTOM STYLES (Animations) ---
const styles = `
  @keyframes scanMove {
    0% { top: 0%; opacity: 0; }
    50% { opacity: 1; }
    100% { top: 100%; opacity: 0; }
  }
  .animate-scan {
    animation: scanMove 2s linear infinite;
    box-shadow: 0 0 20px rgba(34, 211, 238, 0.9);
  }
  .tech-grid {
    background-image: linear-gradient(rgba(0, 255, 255, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 255, 255, 0.05) 1px, transparent 1px);
    background-size: 30px 30px;
  }
  .corner-bracket {
    position: absolute;
    width: 3rem;
    height: 3rem;
    border: 4px solid #06b6d4;
    z-index: 20;
    transition: all 0.3s ease;
  }
`;

// --- TOAST NOTIFICATION ---
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed top-5 right-5 z-[100] flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl transform transition-all animate-bounce-in ${
      type === 'success' ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white' : 
      type === 'error' ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white' :
      'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
    }`}>
      <span className="text-xl bg-white/20 rounded-full w-8 h-8 flex items-center justify-center">
        {type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}
      </span>
      <p className="font-semibold tracking-wide">{message}</p>
    </div>
  );
};

function TeacherDashboard() {
  const { user, logout } = useAuth()
  const { darkMode, toggleDarkMode } = useTheme()
  const [classes, setClasses] = useState([])
  const [selectedClass, setSelectedClass] = useState('')
  const [isSessionActive, setIsSessionActive] = useState(false)
  const [recognitionStatus, setRecognitionStatus] = useState('')
  const [classStats, setClassStats] = useState([])
  const [totalStudents, setTotalStudents] = useState(0)
  const [showStats, setShowStats] = useState(false)
  const [recognizedStudents, setRecognizedStudents] = useState(new Set())
  const [toast, setToast] = useState(null)

  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const streamRef = useRef(null)
  const intervalRef = useRef(null)

  const showToast = (message, type = 'success') => setToast({ message, type })

  // Inject Styles
  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);
    return () => document.head.removeChild(styleSheet);
  }, []);

  useEffect(() => {
    loadClasses()
    return () => {
      stopSession()
    }
  }, [])

  useEffect(() => {
    if (selectedClass) {
      loadClassStats()
    } else {
      setClassStats([])
      setTotalStudents(0)
    }
  }, [selectedClass])

  const loadClasses = async () => {
    try {
      const response = await api.get('/api/classes')
      setClasses(response.data || [])
    } catch (error) {
      setClasses([])
    }
  }

  const loadClassStats = async () => {
    if (!selectedClass) return
    try {
      const response = await api.get(`/api/attendance/class/${selectedClass}/stats`)
      const stats = response.data || []
      setClassStats(stats)
      setTotalStudents(stats.length)
    } catch (error) {
      setClassStats([])
      setTotalStudents(0)
    }
  }

  const startSession = async () => {
    if (!selectedClass) {
      showToast('Please select a class', 'error')
      return
    }
    stopSession();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      setIsSessionActive(true)
      setRecognizedStudents(new Set())
      setRecognitionStatus('System Active - Align Faces')
      intervalRef.current = setInterval(() => {
        captureAndRecognize()
      }, 3000)
      showToast('Session Started', 'success')
    } catch (error) {
      showToast('Camera denied', 'error')
    }
  }

  const stopSession = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => {
        track.stop()
        track.enabled = false
      })
      streamRef.current = null
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    setIsSessionActive(false)
    setRecognitionStatus('')
  }

  const captureAndRecognize = async () => {
    if (!videoRef.current || !canvasRef.current) return
    const video = videoRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    ctx.drawImage(video, 0, 0)
    const imageBase64 = canvas.toDataURL('image/jpeg')

    setRecognitionStatus('🔍 Scanning...')

    try {
      const response = await api.post('/api/face/recognize', {
        image_base64: imageBase64,
        class_id: selectedClass
      })
      const result = response.data

      if (result.student_id) {
        const wasNew = !recognizedStudents.has(result.student_id)
        setRecognizedStudents(prev => new Set(prev).add(result.student_id))
        setRecognitionStatus(`✓ ${wasNew ? 'Verified' : 'Already Marked'}: ${result.message}`)
        if(wasNew) showToast(`Marked: ${result.message}`, 'success')
        if (showStats) loadClassStats()
      } else {
        setRecognitionStatus(`⚠ ${result.message}`)
      }
    } catch (error) {
      setRecognitionStatus('❌ Scan Error')
    }
  }

  // Chart Data (Clean Vertical Bars)
  const chartData = [...classStats]
    .sort((a, b) => a.attendance_percentage - b.attendance_percentage)
    .map(stat => ({
      student: stat.student_id,
      attendance: parseFloat(stat.attendance_percentage.toFixed(1)),
      isLow: stat.is_below_threshold,
    }))

  const avgAttendance = totalStudents > 0
    ? (classStats.reduce((acc, s) => acc + s.attendance_percentage, 0) / totalStudents).toFixed(1)
    : 0
  const lowCount = classStats.filter(s => s.is_below_threshold).length

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans ${
      darkMode
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white'
        : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 text-gray-800'
    }`}>
      
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* Navigation */}
      <nav className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-md shadow-xl sticky top-0 z-50`}>
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${darkMode ? 'bg-indigo-600' : 'bg-gradient-to-br from-indigo-500 to-purple-600'}`}>
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            </div>
            <div>
              <h1 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>FaceGuard AI</h1>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Teacher Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Welcome, <span className="font-semibold">{user?.full_name}</span></span>
            <button onClick={toggleDarkMode} className={`p-2 rounded-lg ${darkMode ? 'bg-gray-700 text-yellow-400' : 'bg-gray-200 text-gray-700'}`}>{darkMode ? '🌙' : '☀️'}</button>
            <button onClick={logout} className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg shadow-lg hover:scale-105 transition">Logout</button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className={`${darkMode ? 'bg-gray-800/50' : 'bg-white/50'} backdrop-blur-sm py-12 mb-8`}>
        <div className="container mx-auto px-6">
          <h2 className={`text-4xl font-bold mb-2 bg-gradient-to-r ${darkMode ? 'from-indigo-400 via-purple-400 to-pink-400' : 'from-indigo-600 via-purple-600 to-pink-600'} bg-clip-text text-transparent`}>Attendance Session</h2>
          <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Start face recognition session to mark attendance automatically</p>
        </div>
      </div>

      <div className="container mx-auto px-6 pb-12">
        {/* Session Card */}
        <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-8 rounded-2xl shadow-2xl mb-6 border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${darkMode ? 'from-indigo-400 to-purple-400' : 'from-indigo-600 to-purple-600'} bg-clip-text text-transparent`}>Start Attendance Session</h3>

          <div className="mb-8">
            <label className={`block font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Select Class</label>
            {classes.length > 0 ? (
              <select value={selectedClass} onChange={(e) => { setSelectedClass(e.target.value); if (isSessionActive) stopSession(); }} disabled={isSessionActive} className={`w-full px-4 py-3 border rounded-xl transition-all ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}>
                <option value="">Select a class</option>
                {classes.map((cls) => (<option key={cls.id} value={cls.id}>{cls.name} ({cls.code})</option>))}
              </select>
            ) : (<div className="p-10 rounded-xl text-center border"><p>No classes available.</p></div>)}
          </div>

          {isSessionActive && (
            <div className="text-center mb-8">
              <p className={`text-2xl font-bold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                Students recognized: <span className={`text-4xl ${recognizedStudents.size === totalStudents ? 'text-green-500' : 'text-indigo-500'}`}>{recognizedStudents.size}</span>
                {totalStudents > 0 && <span className="text-xl"> / {totalStudents}</span>}
              </p>
            </div>
          )}

          {/* --- SCI-FI VIDEO SCANNER --- */}
          <div className="relative mx-auto mb-8 max-w-2xl aspect-video bg-gray-900 rounded-2xl overflow-hidden border-4 border-gray-800 shadow-2xl group">
            <video ref={videoRef} autoPlay playsInline muted className={`w-full h-full object-cover transition-all duration-700 ${isSessionActive ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`} />
            
            {isSessionActive && (
              <>
                <div className="absolute inset-0 pointer-events-none tech-grid opacity-20 z-10"></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-cyan-400 shadow-[0_0_20px_cyan] animate-scan z-20 opacity-80"></div>
                <div className="corner-bracket top-4 left-4 border-t-4 border-l-4"></div>
                <div className="corner-bracket top-4 right-4 border-t-4 border-r-4"></div>
                <div className="corner-bracket bottom-4 left-4 border-b-4 border-l-4"></div>
                <div className="corner-bracket bottom-4 right-4 border-b-4 border-r-4"></div>
                <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30">
                   <div className="bg-black/80 border border-cyan-500/50 text-cyan-300 px-6 py-2 rounded-full font-mono text-sm tracking-widest shadow-lg animate-pulse">{recognitionStatus || 'SYSTEM ACTIVE'}</div>
                </div>
              </>
            )}

            {!isSessionActive && (
               <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-gray-800 z-0">
                  <div className="absolute inset-0 tech-grid opacity-10"></div>
                  <div className="relative mb-6">
                    <div className="absolute -inset-4 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
                    <div className="relative w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center border border-gray-700 shadow-inner">
                      <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                    </div>
                  </div>
                  <h4 className="text-xl font-bold text-gray-300 tracking-wide mb-2">System Standby</h4>
                  <p className="text-gray-500 text-sm max-w-xs text-center px-4">Camera inactive. Select a class and click "Start Session" to begin.</p>
               </div>
            )}
            <canvas ref={canvasRef} className="hidden" />
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            {!isSessionActive ? (
              <button onClick={startSession} disabled={!selectedClass} className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:scale-105 transition-all shadow-lg font-semibold disabled:opacity-50">🎥 Start Session</button>
            ) : (
              <button onClick={stopSession} className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl hover:scale-105 transition-all shadow-lg font-semibold">⏹️ Stop Session</button>
            )}
            <button onClick={() => setShowStats(!showStats)} className="px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:scale-105 transition-all shadow-lg font-semibold">📊 {showStats ? 'Hide' : 'View'} Class Stats</button>
          </div>
        </div>

        {showStats && selectedClass && (
          <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm p-8 rounded-2xl shadow-2xl border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <h3 className={`text-2xl font-bold mb-8 bg-gradient-to-r ${darkMode ? 'from-green-400 to-emerald-400' : 'from-green-600 to-emerald-600'} bg-clip-text text-transparent`}>Class Attendance Statistics</h3>

            {classStats.length === 0 ? (
              <div className="text-center py-16"><h4 className="text-3xl font-bold">No Data</h4><p>Start a session to record attendance.</p></div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                  <div className="relative overflow-hidden p-6 rounded-2xl shadow-xl text-white bg-gradient-to-br from-blue-500 to-indigo-600 transform transition-all hover:-translate-y-2 hover:shadow-2xl">
                    <h4 className="text-sm opacity-90 uppercase font-semibold">Total Students</h4>
                    <p className="text-4xl font-extrabold mt-3">{totalStudents}</p>
                  </div>
                  <div className="relative overflow-hidden p-6 rounded-2xl shadow-xl text-white bg-gradient-to-br from-green-500 to-emerald-600 transform transition-all hover:-translate-y-2 hover:shadow-2xl">
                    <h4 className="text-sm opacity-90 uppercase font-semibold">Avg Attendance</h4>
                    <p className="text-4xl font-extrabold mt-3">{avgAttendance}%</p>
                  </div>
                  <div className="relative overflow-hidden p-6 rounded-2xl shadow-xl text-white bg-gradient-to-br from-red-500 to-pink-600 transform transition-all hover:-translate-y-2 hover:shadow-2xl">
                    <h4 className="text-sm opacity-90 uppercase font-semibold">Below 75%</h4>
                    <p className="text-4xl font-extrabold mt-3">{lowCount}</p>
                  </div>
                </div>

                <div className={`${darkMode ? 'bg-gray-900/50' : 'bg-gray-50'} p-8 rounded-2xl`}>
                  <h4 className={`text-xl font-semibold mb-6 text-center ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>Attendance Overview (Lowest → Highest)</h4>
                  <ResponsiveContainer width="100%" height={Math.max(500, chartData.length * 50)}>
                    <BarChart data={chartData} margin={{ top: 40, right: 30, left: 40, bottom: 80 }}>
                      <defs>
                        <linearGradient id="gradientGood" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#22c55e" stopOpacity={0.9}/><stop offset="100%" stopColor="#22c55e" stopOpacity={0.3}/></linearGradient>
                        <linearGradient id="gradientLow" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ef4444" stopOpacity={0.9}/><stop offset="100%" stopColor="#ef4444" stopOpacity={0.3}/></linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="4 4" stroke={darkMode ? '#374151' : '#e5e7eb'} />
                      <XAxis dataKey="student" angle={-45} textAnchor="end" height={100} tick={{ fill: darkMode ? '#e5e7eb' : '#374151', fontSize: 13 }} />
                      <YAxis domain={[0, 100]} label={{ value: 'Attendance %', angle: -90, position: 'insideLeft', style: { fill: darkMode ? '#e5e7eb' : '#374151' } }} tick={{ fill: darkMode ? '#e5e7eb' : '#374151' }} />
                      <Tooltip contentStyle={{ backgroundColor: darkMode ? '#1f2937' : '#ffffff', border: 'none', borderRadius: '12px' }} formatter={(value) => `${value}%`} />
                      <Legend verticalAlign="top" height={40} />
                      <ReferenceLine y={75} label="75% Threshold" stroke="#f59e0b" strokeDasharray="6 6" />
                      <ReferenceLine y={avgAttendance} label={`Average: ${avgAttendance}%`} stroke="#3b82f6" strokeDasharray="4 4" />
                      <Bar dataKey="attendance" radius={[8, 8, 0, 0]}>
                        <LabelList dataKey="attendance" position="top" formatter={(val) => `${val}%`} style={{ fill: darkMode ? '#e5e7eb' : '#1f2937', fontWeight: 'bold', fontSize: 14 }} />
                        {chartData.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.isLow ? 'url(#gradientLow)' : 'url(#gradientGood)'} />))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default TeacherDashboard