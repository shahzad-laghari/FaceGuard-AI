// import React, { useState } from 'react'
// import { useAuth } from '../context/AuthContext'
// import { useNavigate } from 'react-router-dom'
// import { useTheme } from '../context/ThemeContext'

// function Login() {
//   const [username, setUsername] = useState('')
//   const [password, setPassword] = useState('')
//   const [error, setError] = useState('')
//   const [loading, setLoading] = useState(false)
//   const { login } = useAuth()
//   const navigate = useNavigate()
//   const { darkMode, toggleDarkMode } = useTheme()

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setError('')
//     setLoading(true)

//     const result = await login(username, password)

//     if (result.success) {
//       navigate('/')
//     } else {
//       setError(result.message || 'Login failed')
//     }

//     setLoading(false)
//   }

//   return (
//     <div className={`min-h-screen transition-colors duration-300 flex items-center justify-center p-4 ${
//       darkMode
//         ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'
//         : 'bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500'
//     }`}>
//       <div className={`${darkMode ? 'bg-gray-800/95' : 'bg-white/95'} backdrop-blur-sm rounded-2xl shadow-2xl p-8 w-full max-w-md transform transition-all duration-300 hover:scale-105`}>
//         <div className="flex justify-between items-center mb-6">
//           <div className="text-center flex-1">
//             <div className="inline-block p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mb-3">
//               <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
//               </svg>
//             </div>
//             <h1 className={`text-3xl font-bold mb-2 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent`}>
//               FaceGuard AI
//             </h1>
//             <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Smart Attendance System</p>
//           </div>
//           <button
//             onClick={toggleDarkMode}
//             className={`p-2 rounded-lg transition-all duration-200 ${
//               darkMode
//                 ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600'
//                 : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//             }`}
//           >
//             {darkMode ? (
//               <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
//               </svg>
//             ) : (
//               <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                 <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
//               </svg>
//             )}
//           </button>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           {error && (
//             <div className={`${darkMode ? 'bg-red-900/50 border-red-700' : 'bg-red-100 border-red-400'} border px-4 py-3 rounded-lg ${darkMode ? 'text-red-300' : 'text-red-700'}`}>
//               {error}
//             </div>
//           )}

//           <div className="space-y-2">
//             <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
//               Username
//             </label>
//             <input
//               type="text"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               className={`w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200 ${
//                 darkMode
//                   ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
//                   : 'bg-gray-50 border-gray-300 text-gray-800'
//               } border`}
//               placeholder="Enter your username"
//               required
//             />
//           </div>

//           <div className="space-y-2">
//             <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
//               Password
//             </label>
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className={`w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200 ${
//                 darkMode
//                   ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
//                   : 'bg-gray-50 border-gray-300 text-gray-800'
//               } border`}
//               placeholder="Enter your password"
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transform transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
//           >
//             {loading ? (
//               <span className="flex items-center justify-center">
//                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                 </svg>
//                 Logging in...
//               </span>
//             ) : (
//               'Login'
//             )}
//           </button>
//         </form>

//         <div className={`mt-6 text-center text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-lg`}>
//           <p><span className="font-semibold">Demo:</span> admin / admin123</p>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Login

// import React, { useState } from 'react'
// import { useAuth } from '../context/AuthContext'
// import { useNavigate } from 'react-router-dom'
// import { useTheme } from '../context/ThemeContext'

// function Login() {
//   const [username, setUsername] = useState('')
//   const [password, setPassword] = useState('')
//   const [error, setError] = useState('')
//   const [loading, setLoading] = useState(false)
//   const { login } = useAuth()
//   const navigate = useNavigate()
//   const { darkMode, toggleDarkMode } = useTheme()

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setError('')
//     setLoading(true)

//     const result = await login(username, password)

//     if (result.success) {
//       navigate('/')
//     } else {
//       setError(result.message || 'Login failed')
//     }

//     setLoading(false)
//   }

//   return (
//     <div className={`relative min-h-screen flex items-center justify-center px-4 transition-all duration-500 ${
//       darkMode
//         ? 'bg-gradient-to-br from-black via-[#0b0b1a] to-black'
//         : 'bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500'
//     }`}>

//       {/* Glow Background */}
//       <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-500/30 rounded-full blur-[120px]" />
//       <div className="absolute bottom-0 -right-40 w-[500px] h-[500px] bg-purple-500/30 rounded-full blur-[120px]" />

//       {/* Card */}
//       <div className={`relative w-full max-w-md rounded-3xl p-10 backdrop-blur-xl border transition-all duration-300 ${
//         darkMode
//           ? 'bg-white/5 border-white/10 shadow-[0_0_80px_rgba(99,102,241,0.15)]'
//           : 'bg-white/90 border-white shadow-2xl'
//       }`}>

//         {/* Header */}
//         <div className="flex justify-between items-start mb-10">
//           <div className="text-center w-full">
//             <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-xl mb-4">
//               🔐
//             </div>
//             <h1 className="text-3xl font-black bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
//               FaceGuard AI
//             </h1>
//             <p className={`mt-1 text-sm ${
//               darkMode ? 'text-gray-400' : 'text-gray-600'
//             }`}>
//               Secure Smart Attendance System
//             </p>
//           </div>

//           <button
//             onClick={toggleDarkMode}
//             className="absolute top-6 right-6 p-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
//           >
//             🌗
//           </button>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="space-y-6">

//           {error && (
//             <div className={`px-4 py-3 rounded-xl border text-sm ${
//               darkMode
//                 ? 'bg-red-500/10 border-red-500/30 text-red-300'
//                 : 'bg-red-100 border-red-300 text-red-700'
//             }`}>
//               {error}
//             </div>
//           )}

//           {/* Username */}
//           <div>
//             <label className="text-sm font-semibold opacity-80">
//               Username
//             </label>
//             <input
//               type="text"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               placeholder="Enter your username"
//               required
//               className={`mt-2 w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${
//                 darkMode
//                   ? 'bg-black/40 border-white/10 text-white placeholder-gray-400'
//                   : 'bg-gray-50 border-gray-300'
//               }`}
//             />
//           </div>

//           {/* Password */}
//           <div>
//             <label className="text-sm font-semibold opacity-80">
//               Password
//             </label>
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="Enter your password"
//               required
//               className={`mt-2 w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${
//                 darkMode
//                   ? 'bg-black/40 border-white/10 text-white placeholder-gray-400'
//                   : 'bg-gray-50 border-gray-300'
//               }`}
//             />
//           </div>

//           {/* Button */}
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold shadow-xl hover:scale-105 transition disabled:opacity-50 disabled:scale-100"
//           >
//             {loading ? 'Logging in...' : 'Login'}
//           </button>
//         </form>

//         {/* Demo */}
//         <div className={`mt-8 text-center text-sm rounded-xl px-4 py-3 ${
//           darkMode
//             ? 'bg-white/5 text-gray-400'
//             : 'bg-gray-100 text-gray-600'
//         }`}>
//           <span className="font-semibold">Demo:</span> admin / admin123
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Login




// import React, { useState } from 'react'
// import { useAuth } from '../context/AuthContext'
// import { useNavigate } from 'react-router-dom'
// import { useTheme } from '../context/ThemeContext'
// import { motion } from 'framer-motion'
// import { Lock, User, Eye, EyeOff, AlertCircle } from 'lucide-react'

// function Login() {
//   const [username, setUsername] = useState('')
//   const [password, setPassword] = useState('')
//   const [error, setError] = useState('')
//   const [loading, setLoading] = useState(false)
//   const [showPassword, setShowPassword] = useState(false)
//   const { login } = useAuth()
//   const navigate = useNavigate()
//   const { darkMode, toggleDarkMode } = useTheme()

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setError('')
//     setLoading(true)

//     const result = await login(username, password)

//     if (result.success) {
//       navigate('/')
//     } else {
//       setError(result.message || 'Invalid username or password')
//     }

//     setLoading(false)
//   }

//   return (
//     <div className={`min-h-screen flex items-center justify-center px-4 transition-all duration-700 ${darkMode
//       ? 'bg-gradient-to-br from-gray-900 via-black to-gray-900'
//       : 'bg-gradient-to-br from-gray-100 via-white to-gray-100'
//       }`}>
//       {/* Minimal Background Glow (subtle) */}
//       <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5" />

//       {/* Compact Card */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="relative z-10 w-full max-w-sm"
//       >
//         <div className={`p-8 rounded-2xl shadow-xl backdrop-blur-md border transition-all ${darkMode
//           ? 'bg-white/5 border-white/10'
//           : 'bg-white/80 border-gray-200'
//           }`}>
//           {/* Header */}
//           <div className="text-center mb-8">
//             <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-md mb-4">
//               <Lock className="w-8 h-8 text-white" />
//             </div>
//             <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
//               FaceGuard AI
//             </h1>
//             <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//               Secure Attendance System
//             </p>
//           </div>

//           {/* Dark Mode Toggle */}
//           <button
//             onClick={toggleDarkMode}
//             className="absolute top-6 right-6 p-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
//           >
//             🌗
//           </button>

//           {/* Error */}
//           {error && (
//             <motion.div
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               className={`mb-6 p-4 rounded-lg border flex items-center gap-3 text-sm ${darkMode
//                 ? 'bg-red-500/10 border-red-500/30 text-red-300'
//                 : 'bg-red-50 border-red-300 text-red-700'
//                 }`}
//             >
//               <AlertCircle className="w-5 h-5" />
//               {error}
//             </motion.div>
//           )}

//           {/* Form */}
//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Username */}
//             <div className="relative">
//               <input
//                 type="text"
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 required
//                 className={`w-full px-4 py-3 rounded-lg text-base outline-none transition peer ${darkMode
//                   ? 'bg-white/10 text-white border-white/10 focus:border-indigo-400'
//                   : 'bg-gray-50 text-gray-900 border-gray-300 focus:border-indigo-500'
//                   } border`}
//                 placeholder=" "
//               />
//               <label className={`absolute left-4 top-3 text-base pointer-events-none transition-all ${darkMode ? 'text-gray-400' : 'text-gray-500'
//                 } peer-focus:-top-2 peer-focus:left-3 peer-focus:text-xs peer-focus:text-indigo-500 peer-valid:-top-2 peer-valid:left-3 peer-valid:text-xs peer-valid:text-indigo-500`}>
//                 Username
//               </label>
//               <User className="absolute right-4 top-3.5 w-5 h-5 text-indigo-500" />
//             </div>

//             {/* Password */}
//             <div className="relative">
//               <input
//                 type={showPassword ? 'text' : 'password'}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//                 className={`w-full px-4 py-3 rounded-lg text-base outline-none transition peer ${darkMode
//                   ? 'bg-white/10 text-white border-white/10 focus:border-indigo-400'
//                   : 'bg-gray-50 text-gray-900 border-gray-300 focus:border-indigo-500'
//                   } border`}
//                 placeholder=" "
//               />
//               <label className={`absolute left-4 top-3 text-base pointer-events-none transition-all ${darkMode ? 'text-gray-400' : 'text-gray-500'
//                 } peer-focus:-top-2 peer-focus:left-3 peer-focus:text-xs peer-focus:text-indigo-500 peer-valid:-top-2 peer-valid:left-3 peer-valid:text-xs peer-valid:text-indigo-500`}>
//                 Password
//               </label>
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-4 top-3.5"
//               >
//                 {showPassword ? <EyeOff className="w-5 h-5 text-indigo-500" /> : <Eye className="w-5 h-5 text-indigo-500" />}
//               </button>
//             </div>

//             {/* Button */}
//             <motion.button
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//               type="submit"
//               disabled={loading}
//               className="w-full py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-md hover:shadow-lg transition disabled:opacity-70"
//             >
//               {loading ? 'Logging in...' : 'Login'}
//             </motion.button>
//           </form>

//           {/* Demo */}
//           <div className={`mt-6 p-4 rounded-lg text-center text-sm border ${darkMode
//             ? 'bg-white/5 border-white/10 text-gray-300'
//             : 'bg-gray-50 border-gray-300 text-gray-700'
//             }`}>
//             <p className="font-medium mb-1">Demo Credentials</p>
//             <p>username: <span className="font-bold">admin</span> | password: <span className="font-bold">admin123</span></p>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   )
// }

// export default Login



// import React, { useState } from 'react'
// import { motion } from 'framer-motion'
// import { User, Lock, Eye, EyeOff, AlertTriangle } from 'lucide-react'
// import { useNavigate } from 'react-router-dom'
// import { useAuth } from '../context/AuthContext'
// import { useTheme } from '../context/ThemeContext'

// export default function Login() {
//   const [username, setUsername] = useState('')
//   const [password, setPassword] = useState('')
//   const [showPassword, setShowPassword] = useState(false)
//   const [error, setError] = useState('')
//   const [loading, setLoading] = useState(false)

//   const { login } = useAuth()
//   const { darkMode, toggleDarkMode } = useTheme()
//   const navigate = useNavigate()

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setError('')
//     setLoading(true)

//     const result = await login(username, password)

//     if (result?.success) {
//       navigate('/')
//     } else {
//       setError(result?.message || 'Invalid username or password')
//     }

//     setLoading(false)
//   }

//   return (
//     <div
//       className={`min-h-screen flex items-center justify-center px-4 transition-colors duration-700 ${darkMode
//         ? 'bg-gradient-to-br from-black via-gray-900 to-black'
//         : 'bg-gradient-to-br from-gray-100 via-white to-gray-100'
//         }`}
//     >
//       {/* background glow */}
//       <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 blur-3xl" />

//       {/* Card */}
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="relative z-10 w-full max-w-md"
//       >
//         <div
//           className={`rounded-3xl border shadow-2xl backdrop-blur-xl p-8 ${darkMode
//             ? 'bg-white/5 border-white/10'
//             : 'bg-white/80 border-gray-200'
//             }`}
//         >
//           {/* Theme toggle */}
//           <button
//             onClick={toggleDarkMode}
//             className="absolute top-5 right-5 text-xl"
//           >
//             🌗
//           </button>

//           {/* Header */}
//           <div className="text-center mb-8">
//             <div className="mx-auto w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 shadow-lg mb-4">
//               <Lock className="text-white w-7 h-7" />
//             </div>
//             <h1 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
//               FaceGuard AI
//             </h1>
//             <p
//               className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'
//                 }`}
//             >
//               Secure Attendance System
//             </p>
//           </div>

//           {/* Error */}
//           {error && (
//             <motion.div
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               className={`mb-6 flex items-center gap-3 p-4 rounded-xl text-sm border ${darkMode
//                 ? 'bg-red-500/10 border-red-500/30 text-red-300'
//                 : 'bg-red-50 border-red-300 text-red-700'
//                 }`}
//             >
//               <AlertTriangle className="w-5 h-5" />
//               {error}
//             </motion.div>
//           )}

//           {/* Form */}
//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Username */}
//             <div className="relative">
//               <User className="absolute left-4 top-3.5 w-5 h-5 text-indigo-500" />
//               <input
//                 type="text"
//                 required
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 placeholder="Username"
//                 className={`w-full pl-12 pr-4 py-3 rounded-xl outline-none transition border ${darkMode
//                   ? 'bg-white/10 border-white/10 text-white focus:border-indigo-400'
//                   : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-indigo-500'
//                   }`}
//               />
//             </div>

//             {/* Password */}
//             <div className="relative">
//               <Lock className="absolute left-4 top-3.5 w-5 h-5 text-indigo-500" />
//               <input
//                 type={showPassword ? 'text' : 'password'}
//                 required
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Password"
//                 className={`w-full pl-12 pr-12 py-3 rounded-xl outline-none transition border ${darkMode
//                   ? 'bg-white/10 border-white/10 text-white focus:border-indigo-400'
//                   : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-indigo-500'
//                   }`}
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-4 top-3.5 text-indigo-500"
//               >
//                 {showPassword ? <EyeOff /> : <Eye />}
//               </button>
//             </div>

//             {/* Forgot */}
//             <div className="text-right text-sm">
//               <span className="text-indigo-500 cursor-pointer hover:underline">
//                 Forgot password?
//               </span>
//             </div>

//             {/* Button */}
//             <motion.button
//               whileHover={{ scale: 1.03 }}
//               whileTap={{ scale: 0.97 }}
//               disabled={loading}
//               className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg disabled:opacity-60"
//             >
//               {loading ? 'Signing in...' : 'Login'}
//             </motion.button>
//           </form>

//           {/* Demo */}
//           <div
//             className={`mt-6 p-4 rounded-xl text-center text-sm border ${darkMode
//               ? 'bg-white/5 border-white/10 text-gray-300'
//               : 'bg-gray-50 border-gray-300 text-gray-700'
//               }`}
//           >
//             <p className="font-semibold mb-1">Demo Credentials</p>
//             <p>
//               <span className="font-bold">admin</span> /{' '}
//               <span className="font-bold">admin123</span>
//             </p>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   )
// }


// import React, { useState, useRef, useCallback } from 'react'
// import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion'
// import { User, Lock, Eye, EyeOff, AlertTriangle, Zap, Sparkles } from 'lucide-react'
// import { useNavigate } from 'react-router-dom'
// import { useAuth } from '../context/AuthContext'
// import { useTheme } from '../context/ThemeContext'

// import Particles from '@tsparticles/react'
// import { loadSlim } from '@tsparticles/slim'

// export default function Login() {
//   const [username, setUsername] = useState('')
//   const [password, setPassword] = useState('')
//   const [showPassword, setShowPassword] = useState(false)
//   const [error, setError] = useState('')
//   const [loading, setLoading] = useState(false)

//   const { login } = useAuth()
//   const { darkMode, toggleDarkMode } = useTheme()
//   const navigate = useNavigate()

//   // Mouse tracking
//   const containerRef = useRef(null)
//   const mouseX = useMotionValue(0)
//   const mouseY = useMotionValue(0)
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

//   const handleMouseMove = useCallback((e) => {
//     const rect = e.currentTarget.getBoundingClientRect()
//     const x = (e.clientX - rect.left - rect.width / 2) / 15
//     const y = (e.clientY - rect.top - rect.height / 2) / 15
//     mouseX.set(x)
//     mouseY.set(y)

//     const posX = (e.clientX - rect.left) / rect.width
//     const posY = (e.clientY - rect.top) / rect.height
//     setMousePosition({ x: posX, y: posY })
//   }, [mouseX, mouseY])

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setError('')
//     setLoading(true)

//     const result = await login(username, password)

//     if (result?.success) {
//       navigate('/')
//     } else {
//       setError(result?.message || 'Invalid username or password')
//     }

//     setLoading(false)
//   }

//   const particlesInit = useCallback(async (engine) => {
//     await loadSlim(engine)
//   }, [])

//   const particlesOptions = {
//     background: { color: { value: 'transparent' } },
//     fpsLimit: 120,
//     particles: {
//       color: { value: darkMode ? ['#06b6d4', '#8b5cf6'] : ['#0891b2', '#7c3aed'] },
//       links: { enable: false },
//       move: { enable: true, speed: 0.8, direction: 'none', random: true },
//       number: { value: 60, density: { enable: true, area: 800 } },
//       opacity: { value: 0.3 },
//       shape: { type: 'circle' },
//       size: { value: { min: 1, max: 4 } },
//     },
//     detectRetina: true,
//   }

//   return (
//     <div
//       ref={containerRef}
//       onMouseMove={handleMouseMove}
//       className={`min-h-screen flex items-center justify-center px-4 overflow-hidden relative ${darkMode
//         ? 'bg-gradient-to-br from-gray-900 via-[#0a0e27] to-[#1a1f4d]'
//         : 'bg-gradient-to-br from-gray-50 via-blue-50/50 to-cyan-50/50'
//         } transition-colors duration-1000`}
//     >
//       {/* Particles */}
//       <Particles init={particlesInit} options={particlesOptions} className="absolute inset-0 -z-10" />

//       {/* Mouse Gradient */}
//       <motion.div
//         className="fixed inset-0 pointer-events-none -z-10 opacity-30"
//         animate={{
//           background: [
//             `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(6, 182, 212, 0.3) 0%, transparent 50%)`,
//             `radial-gradient(circle at ${(1 - mousePosition.x) * 100}% ${(1 - mousePosition.y) * 100}%, rgba(139, 92, 246, 0.3) 0%, transparent 50%)`,
//           ],
//         }}
//         transition={{ duration: 0.8 }}
//       />

//       {/* Floating Blobs */}
//       <motion.div
//         animate={{ x: [0, 80, 0], y: [0, -60, 0] }}
//         transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
//         className="absolute top-20 left-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl"
//       />
//       <motion.div
//         animate={{ x: [0, -80, 0], y: [0, 60, 0] }}
//         transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
//         className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
//       />

//       {/* 3D Tilt Card */}
//       <div className="perspective-1000">
//         <motion.div
//           style={{
//             rotateX: useTransform(mouseY, [-150, 150], [18, -18]),
//             rotateY: useTransform(mouseX, [-150, 150], [-18, 18]),
//             transformStyle: "preserve-3d",
//           }}
//           className="relative z-10 w-full max-w-lg"
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//         >
//           <div
//             className={`rounded-3xl border shadow-2xl backdrop-blur-xl p-10 ${darkMode
//               ? 'bg-white/5 border-white/10 shadow-cyan-500/20'
//               : 'bg-white/80 border-gray-200 shadow-gray-300/50'
//               }`}
//           >
//             {/* Theme Toggle */}
//             <motion.button
//               onClick={toggleDarkMode}
//               className={`absolute top-6 right-6 p-3 rounded-xl group ${darkMode ? 'bg-gray-800/50' : 'bg-gray-100/80'
//                 } shadow-lg`}
//               whileHover={{ scale: 1.1 }}
//               whileTap={{ scale: 0.9 }}
//             >
//               <motion.div
//                 className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity"
//               />
//               <motion.div
//                 animate={{ rotate: darkMode ? 360 : 0 }}
//                 transition={{ duration: 0.5 }}
//                 className="text-2xl relative z-10"
//               >
//                 {darkMode ? '☀️' : '🌙'}
//               </motion.div>
//             </motion.button>

//             {/* Header */}
//             <div className="text-center mb-9">
//               <motion.div
//                 className="mx-auto flex flex-col items-center gap-5 group"
//                 whileHover={{ scale: 1.05 }}
//               >
//                 <motion.div
//                   className="relative p-4 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 shadow-2xl"
//                   whileHover={{ rotate: 360 }}
//                   transition={{ duration: 0.8 }}
//                 >
//                   <Lock className="w-9 h-9 text-white" />
//                   <motion.div
//                     animate={{ rotate: 360 }}
//                     transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
//                     className="absolute -inset-1 rounded-2xl border-2 border-cyan-500/50"
//                   />
//                 </motion.div>
//                 <div>
//                   <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
//                     FaceGuard AI
//                   </h1>
//                   <p className={`text-base mt-2 flex items-center gap-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//                     <Sparkles className="w-5 h-5 text-cyan-400" />
//                     Secure Attendance System
//                   </p>
//                 </div>
//               </motion.div>
//             </div>

//             {/* Error */}
//             <AnimatePresence>
//               {error && (
//                 <motion.div
//                   initial={{ opacity: 0, y: -10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   className={`mb-7 flex items-center gap-3 p-4 rounded-xl text-sm border ${darkMode
//                     ? 'bg-red-500/10 border-red-500/30 text-red-300'
//                     : 'bg-red-50 border-red-300 text-red-700'
//                     }`}
//                 >
//                   <AlertTriangle className="w-5 h-5" />
//                   {error}
//                 </motion.div>
//               )}
//             </AnimatePresence>

//             {/* Form with autocomplete off */}
//             <form onSubmit={handleSubmit} autoComplete="off" className="space-y-7">
//               {/* Username Field */}
//               <div className="relative">
//                 <User className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-cyan-500 transition-all duration-300 pointer-events-none" />
//                 <input
//                   type="text"
//                   required
//                   value={username}
//                   onChange={(e) => setUsername(e.target.value)}
//                   placeholder="Username"
//                   autoComplete="off"
//                   name="username-field"  // Generic name to avoid autofill trigger
//                   className={`w-full pl-14 pr-5 py-4 rounded-xl outline-none transition-all border-2 ${darkMode
//                     ? 'bg-white/10 border-white/10 text-white placeholder-gray-500 focus:border-cyan-400'
//                     : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-cyan-500'
//                     } focus:ring-4 focus:ring-cyan-500/30`}
//                 />
//               </div>

//               {/* Password Field */}
//               <div className="relative">
//                 <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-cyan-500 transition-all duration-300 pointer-events-none" />
//                 <input
//                   type={showPassword ? 'text' : 'password'}
//                   required
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   placeholder="Password"
//                   autoComplete="new-password"
//                   name="password-field"  // Generic name
//                   className={`w-full pl-14 pr-14 py-4 rounded-xl outline-none transition-all border-2 ${darkMode
//                     ? 'bg-white/10 border-white/10 text-white placeholder-gray-500 focus:border-cyan-400'
//                     : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-cyan-500'
//                     } focus:ring-4 focus:ring-cyan-500/30`}
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-5 top-1/2 -translate-y-1/2 text-cyan-500 hover:scale-110 transition"
//                 >
//                   {showPassword ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
//                 </button>
//               </div>

//               <div className="text-right text-base text-cyan-400 hover:underline cursor-pointer">
//                 Forgot password?
//               </div>

//               <motion.button
//                 whileHover={{ scale: 1.03 }}
//                 whileTap={{ scale: 0.97 }}
//                 disabled={loading}
//                 className="w-full py-4 rounded-xl font-bold text-lg text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 shadow-2xl relative overflow-hidden group"
//               >
//                 <motion.div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
//                 <span className="relative z-10 flex items-center justify-center gap-3">
//                   {loading ? (
//                     <>
//                       <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
//                         <Zap className="w-6 h-6" />
//                       </motion.div>
//                       Signing in...
//                     </>
//                   ) : (
//                     'Login'
//                   )}
//                 </span>
//               </motion.button>
//             </form>

//             {/* Demo Box */}
//             <div className={`mt-8 p-5 rounded-2xl text-center border backdrop-blur-xl ${darkMode
//               ? 'bg-white/5 border-white/10 text-gray-300'
//               : 'bg-gray-50/80 border-gray-300 text-gray-700'
//               }`}>
//               <p className="font-semibold mb-2 text-base">Demo Credentials</p>
//               <p className="text-base">
//                 Username: <span className="font-bold text-cyan-400">admin</span> |
//                 Password: <span className="font-bold text-cyan-400">admin123</span>
//               </p>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   )
// }





import React, { useState, useRef, useCallback } from 'react'
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion'
import { User, Lock, Eye, EyeOff, AlertTriangle, Zap, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

import Particles from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { login } = useAuth()
  const { darkMode, toggleDarkMode } = useTheme()
  const navigate = useNavigate()

  // Mouse tracking
  const containerRef = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 }) // center initial for better look

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) / 15
    const y = (e.clientY - rect.top - rect.height / 2) / 15
    mouseX.set(x)
    mouseY.set(y)

    const posX = (e.clientX - rect.left) / rect.width
    const posY = (e.clientY - rect.top) / rect.height
    setMousePosition({ x: posX, y: posY })
  }, [mouseX, mouseY])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const result = await login(username, password)

    if (result?.success) {
      navigate('/')
    } else {
      setError(result?.message || 'Invalid username or password')
    }

    setLoading(false)
  }

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine)
  }, [])

  const particlesOptions = {
    background: { color: { value: 'transparent' } },
    fpsLimit: 120,
    particles: {
      color: { value: darkMode ? ['#06b6d4', '#8b5cf6'] : ['#0891b2', '#7c3aed'] },
      links: { enable: false },
      move: { enable: true, speed: 0.5, direction: 'none', random: true },
      number: { value: 40, density: { enable: true, area: 800 } },
      opacity: { value: 0.25 },
      shape: { type: 'circle' },
      size: { value: { min: 1, max: 3 } },
    },
    detectRetina: true,
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`min-h-screen flex items-center justify-center px-4 overflow-hidden relative ${darkMode
        ? 'bg-gradient-to-br from-gray-900 via-[#0a0e27] to-[#1a1f4d]'
        : 'bg-gradient-to-br from-gray-50 via-blue-50/50 to-cyan-50/50'
        } transition-colors duration-1000`}
    >
      {/* Particles - Lighter for better perf */}
      <Particles init={particlesInit} options={particlesOptions} className="absolute inset-0 -z-10" />

      {/* Mouse Gradient - Center initial */}
      <motion.div
        className="fixed inset-0 pointer-events-none -z-10 opacity-30"
        animate={{
          background: [
            `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(6, 182, 212, 0.3) 0%, transparent 50%)`,
            `radial-gradient(circle at ${(1 - mousePosition.x) * 100}% ${(1 - mousePosition.y) * 100}%, rgba(139, 92, 246, 0.3) 0%, transparent 50%)`,
          ],
        }}
        transition={{ duration: 0.8 }}
      />

      {/* Floating Blobs */}
      <motion.div
        animate={{ x: [0, 80, 0], y: [0, -60, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 left-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -80, 0], y: [0, 60, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
      />

      {/* 3D Tilt Card */}
      <div className="perspective-[1000px]">
        <motion.div
          style={{
            rotateX: useTransform(mouseY, [-150, 150], [18, -18]),
            rotateY: useTransform(mouseX, [-150, 150], [-18, 18]),
            transformStyle: "preserve-3d",
          }}
          className="relative z-10 w-full max-w-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div
            className={`rounded-3xl border shadow-2xl backdrop-blur-xl p-10 ${darkMode
              ? 'bg-white/5 border-white/10 shadow-cyan-500/20'
              : 'bg-white/90 border-gray-200 shadow-gray-300/50'
              }`}
          >
            {/* Theme Toggle */}
            <motion.button
              onClick={toggleDarkMode}
              aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
              className={`absolute top-6 right-6 p-3 rounded-xl group ${darkMode ? 'bg-gray-800/50' : 'bg-gray-100/80'
                } shadow-lg`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity"
              />
              <motion.div
                animate={{ rotate: darkMode ? 360 : 0 }}
                transition={{ duration: 0.5 }}
                className="text-2xl relative z-10"
              >
                {darkMode ? '☀️' : '🌙'}
              </motion.div>
            </motion.button>

            {/* Header */}
            <div className="text-center mb-9">
              <motion.div
                className="mx-auto flex flex-col items-center gap-5 group"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  className="relative p-4 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 shadow-2xl"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                >
                  <Lock className="w-9 h-9 text-white" />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-1 rounded-2xl border-2 border-cyan-500/50"
                  />
                </motion.div>
                <div>
                  <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                    FaceGuard AI
                  </h1>
                  <p className={`text-base mt-2 flex items-center gap-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    <Sparkles className="w-5 h-5 text-cyan-400" />
                    Secure Attendance System
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`mb-7 flex items-center gap-3 p-4 rounded-xl text-sm border ${darkMode
                    ? 'bg-red-500/10 border-red-500/30 text-red-300'
                    : 'bg-red-50 border-red-300 text-red-700'
                    }`}
                  role="alert"
                >
                  <AlertTriangle className="w-5 h-5" />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleSubmit} autoComplete="off" className="space-y-7">
              {/* Username Field */}
              <div className="relative">
                <label htmlFor="username" className="sr-only">Enter your username</label>
                <User className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-cyan-500 transition-all duration-300 pointer-events-none" />
                <input
                  id="username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  autoComplete="off"
                  name="username-field"
                  className={`w-full pl-14 pr-5 py-4 rounded-xl outline-none transition-all border-2 ${darkMode
                    ? 'bg-white/10 border-white/10 text-white placeholder-gray-500 focus:border-cyan-400'
                    : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-cyan-500'
                    } focus:ring-4 focus:ring-cyan-500/30`}
                />
              </div>

              {/* Password Field */}
              <div className="relative">
                <label htmlFor="password" className="sr-only">Enter your password</label>
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-cyan-500 transition-all duration-300 pointer-events-none" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  autoComplete="new-password"
                  name="password-field"
                  className={`w-full pl-14 pr-14 py-4 rounded-xl outline-none transition-all border-2 ${darkMode
                    ? 'bg-white/10 border-white/10 text-white placeholder-gray-500 focus:border-cyan-400'
                    : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-cyan-500'
                    } focus:ring-4 focus:ring-cyan-500/30`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-cyan-500 hover:scale-110 transition"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
                </button>
              </div>

              <div className="text-right">
                <button
                  type="button"
                  onClick={() => alert('Forgot password? Contact admin for help!')}
                  className="text-base text-cyan-400 hover:underline focus:outline-none"
                >
                  Forgot password?
                </button>
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                disabled={loading}
                className="w-full py-4 rounded-xl font-bold text-lg text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 shadow-2xl relative overflow-hidden group"
              >
                <motion.div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {loading ? (
                    <>
                      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                        <Zap className="w-6 h-6" />
                      </motion.div>
                      Signing in...
                    </>
                  ) : (
                    'Login'
                  )}
                </span>
              </motion.button>
            </form>

            {/* Demo Box */}
            <div className={`mt-8 p-5 rounded-2xl text-center border backdrop-blur-xl ${darkMode
              ? 'bg-white/5 border-white/10 text-gray-300'
              : 'bg-gray-50/80 border-gray-300 text-gray-700'
              }`}>
              <p className="font-semibold mb-2 text-base"></p>
              <p className="text-base">
                Username: <span className="font-bold text-cyan-400"></span> |
                Password: <span className="font-bold text-cyan-400"></span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}