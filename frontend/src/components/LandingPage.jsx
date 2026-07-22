


// import React, { useRef, useEffect } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useTheme } from '../context/ThemeContext'
// import {
//   motion,
//   useScroll,
//   useTransform,  // Yeh correct hai (pehle galat likha tha)
//   useSpring,
//   useInView,
//   useMotionValue,
//   animate,
// } from 'framer-motion'
// import heroImage from '../assets/hero.png'

// function LandingPage() {
//   const navigate = useNavigate()
//   const { darkMode, toggleDarkMode } = useTheme()

//   // Parallax
//   const { scrollYProgress } = useScroll()
//   const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
//   const heroY = useTransform(smoothProgress, [0, 1], [0, -200])
//   const orb1Y = useTransform(smoothProgress, [0, 1], [0, 150])
//   const orb2Y = useTransform(smoothProgress, [0, 1], [0, -200])

//   // Fixed CountUp Component
//   const CountUp = ({ end, suffix = '' }) => {
//     const ref = useRef(null)
//     const isInView = useInView(ref, { once: true })
//     const count = useMotionValue(0)
//     const rounded = useTransform(count, (latest) => Math.round(latest))  // Yeh correct

//     useEffect(() => {
//       if (isInView) {
//         animate(count, end, { duration: 2.5, ease: 'easeOut' })
//       }
//     }, [isInView, count, end])

//     return (
//       <motion.span ref={ref}>
//         {rounded.get()}{suffix}
//       </motion.span>
//     )
//   }

//   // Word reveal variants
//   const container = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: { staggerChildren: 0.15 },
//     },
//   }

//   const child = {
//     hidden: { opacity: 0, y: 50 },
//     visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
//   }

//   const headingLine1 = 'Smarter Attendance'.split(' ')
//   const headingLine2 = 'With Face & AI'.split(' ')

//   const features = [
//     { icon: '🧠', title: 'Face Recognition', desc: 'AI-based real-time attendance marking' },
//     { icon: '🚫', title: 'Anti Proxy', desc: 'No fake or proxy attendance possible' },
//     { icon: '📊', title: 'Smart Reports', desc: 'Daily, monthly & subject-wise analytics' },
//     { icon: '🔔', title: 'Auto Alerts', desc: '75% attendance warning system' },
//   ]

//   return (
//     <div
//       className={`relative overflow-hidden min-h-screen transition-all duration-700 ${darkMode
//         ? 'bg-gradient-to-br from-[#000511] via-[#000b1a] to-[#001122] text-white'
//         : 'bg-gradient-to-br from-cyan-50 via-blue-50 to-teal-50 text-gray-800'
//         }`}
//     >

//       {/* Glow Orbs */}
//       <motion.div style={{ y: orb1Y }} className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-cyan-600/40 rounded-full blur-[140px]" />
//       <motion.div style={{ y: orb2Y }} className="absolute top-40 -right-40 w-[600px] h-[600px] bg-blue-600/40 rounded-full blur-[140px]" />

//       {/* ADVANCED NAVBAR */}
//       <motion.nav
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         transition={{ duration: 0.8 }}
//         className={`sticky top-0 z-50 backdrop-blur-2xl border-b ${darkMode ? 'bg-black/70 border-cyan-500/20' : 'bg-white/80 border-cyan-500/10'
//           }`}
//       >
//         <div className="container mx-auto px-6 py-5 flex justify-between items-center">
//           <div className="flex items-center gap-4">
//             <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-2xl">
//               🔐
//             </div>
//             <span className="text-3xl font-extrabold tracking-tight">FaceGuard AI</span>
//           </div>

//           <div className="hidden md:flex items-center gap-10">
//             <a href="#home" className="relative text-lg font-medium hover:text-cyan-400 transition after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-cyan-400 after:transition-all hover:after:w-full">Home</a>
//             <a href="#features" className="relative text-lg font-medium hover:text-cyan-400 transition after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-cyan-400 after:transition-all hover:after:w-full">Features</a>
//             <a href="#how" className="relative text-lg font-medium hover:text-cyan-400 transition after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-cyan-400 after:transition-all hover:after:w-full">How It Works</a>
//             <a href="#contact" className="relative text-lg font-medium hover:text-cyan-400 transition after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-cyan-400 after:transition-all hover:after:w-full">Contact</a>
//           </div>

//           <div className="flex items-center gap-6">
//             <button onClick={toggleDarkMode} className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition backdrop-blur">
//               🌗
//             </button>
//             <button
//               onClick={() => navigate('/login')}
//               className="px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-xl hover:shadow-cyan-500/50 hover:scale-105 transition"
//             >
//               Get Started
//             </button>
//           </div>
//         </div>
//       </motion.nav>

//       {/* HERO */}
//       <section id="home" className="container mx-auto px-6 py-32 relative z-10">
//         <div className="grid md:grid-cols-2 gap-20 items-center">
//           <motion.div
//             initial={{ opacity: 0, x: -100 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//           >
//             <motion.span
//               initial={{ opacity: 0 }}
//               whileInView={{ opacity: 1 }}
//               className="inline-block mb-6 px-6 py-2 rounded-full text-sm font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/50"
//             >
//               AI Powered Attendance System
//             </motion.span>

//             <h1 className="text-6xl md:text-7xl font-black leading-tight mb-8">
//               <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }}>
//                 {headingLine1.map((word, i) => (
//                   <motion.span
//                     key={i}
//                     variants={child}
//                     className="inline-block mr-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-teal-400 bg-clip-text text-transparent"
//                   >
//                     {word}
//                   </motion.span>
//                 ))}
//               </motion.div>
//               <br />
//               <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }}>
//                 {headingLine2.map((word, i) => (
//                   <motion.span
//                     key={i}
//                     variants={child}
//                     className="inline-block mr-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-teal-400 bg-clip-text text-transparent"
//                   >
//                     {word}
//                   </motion.span>
//                 ))}
//               </motion.div>
//             </h1>

//             <motion.p
//               initial={{ opacity: 0 }}
//               whileInView={{ opacity: 1 }}
//               transition={{ delay: 0.5 }}
//               className={`text-xl mb-12 max-w-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
//             >
//               Automate attendance using real-time face recognition & advanced analytics. No proxies. No cheating. Fully secure & intelligent.
//             </motion.p>

//             <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} className="flex gap-6">
//               <button
//                 onClick={() => navigate('/login')}
//                 className="px-10 py-5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 transition"
//               >
//                 Start Free
//               </button>
//               <button className="px-10 py-5 rounded-xl border-2 border-cyan-500/70 font-bold hover:bg-cyan-500/10 transition backdrop-blur">
//                 View Features
//               </button>
//             </motion.div>
//           </motion.div>

//           <motion.div style={{ y: heroY }} className="relative perspective-1000">
//             <motion.div
//               whileHover={{ rotateY: 15, rotateX: 10, scale: 1.05 }}
//               transition={{ type: 'spring' }}
//               style={{ transformStyle: 'preserve-3d' }}
//             >
//               <img
//                 src={heroImage}
//                 alt="FaceGuard AI"
//                 className="w-full rounded-3xl shadow-2xl drop-shadow-[0_60px_100px_rgba(0,0,0,0.6)]"
//               />
//             </motion.div>
//           </motion.div>
//         </div>
//       </section>

//       {/* FEATURES */}
//       <section id="features" className="container mx-auto px-6 py-32">
//         <motion.h2
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           className="text-5xl font-extrabold text-center mb-24"
//         >
//           Powerful Features
//         </motion.h2>

//         <motion.div
//           variants={container}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//           className="grid md:grid-cols-4 gap-10"
//         >
//           {features.map((f, i) => (
//             <motion.div
//               key={i}
//               variants={child}
//               whileHover={{ scale: 1.08, rotateY: 10, rotateX: 10, translateZ: 50, borderColor: '#06b6d4' }}
//               className={`group relative p-10 rounded-3xl border backdrop-blur-2xl transition-all duration-500 perspective-1000 ${darkMode
//                 ? 'bg-white/5 border-cyan-500/20 hover:border-cyan-500/60'
//                 : 'bg-white/70 border-cyan-500/20 shadow-2xl hover:shadow-3xl'
//                 }`}
//               style={{ transformStyle: 'preserve-3d' }}
//             >
//               <div className="text-5xl mb-6 group-hover:scale-110 transition">{f.icon}</div>
//               <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
//               <p className="opacity-80 leading-relaxed">{f.desc}</p>
//             </motion.div>
//           ))}
//         </motion.div>
//       </section>

//       {/* HOW IT WORKS */}
//       <section id="how" className="container mx-auto px-6 py-32">
//         <motion.h2
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           className="text-5xl font-extrabold text-center mb-24"
//         >
//           How It Works
//         </motion.h2>

//         <div className="grid md:grid-cols-4 gap-10 relative">
//           <div className="absolute top-1/2 left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent hidden md:block" />
//           {[
//             { step: '1', title: 'Register Faces', desc: 'Upload or capture student faces securely' },
//             { step: '2', title: 'Start Session', desc: 'Teacher initiates class attendance' },
//             { step: '3', title: 'AI Detects', desc: 'Real-time face recognition marks attendance' },
//             { step: '4', title: 'Get Reports', desc: 'Instant analytics & alerts' },
//           ].map((s, i) => (
//             <motion.div
//               key={i}
//               whileHover={{ scale: 1.05, y: -10 }}
//               className="relative bg-white/5 backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-10 text-center shadow-2xl"
//             >
//               <span className="text-6xl font-black text-cyan-400">{s.step}</span>
//               <h3 className="text-2xl font-bold mt-6">{s.title}</h3>
//               <p className="mt-4 opacity-80">{s.desc}</p>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* STATS */}
//       <section className="container mx-auto px-6 py-32">
//         <div className="grid md:grid-cols-4 gap-10">
//           {[
//             { num: 99, suffix: '%', label: 'Accuracy' },
//             { num: 90, suffix: '%', label: 'Time Saved' },
//             { num: 50, suffix: '+', label: 'Institutions' },
//             { num: 100, suffix: '%', label: 'Secure' },
//           ].map((stat, i) => (
//             <motion.div
//               key={i}
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               className="p-12 rounded-3xl bg-gradient-to-br from-cyan-900/20 to-blue-900/20 border border-cyan-500/40 text-center backdrop-blur"
//             >
//               <div className="text-7xl font-black text-cyan-400">
//                 <CountUp end={stat.num} suffix={stat.suffix} />
//               </div>
//               <p className="text-2xl mt-6 font-semibold">{stat.label}</p>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       COMING SOON
//       <section className="container mx-auto px-6 py-32">
//         <motion.div
//           initial={{ opacity: 0, scale: 0.9 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           className={`relative p-20 rounded-3xl border overflow-hidden backdrop-blur-xl ${darkMode
//             ? 'bg-gradient-to-br from-cyan-900/40 to-blue-900/40 border-cyan-500/30'
//             : 'bg-gradient-to-br from-cyan-100 to-blue-100 border-cyan-500/20'
//             }`}
//         >
//           <motion.span
//             animate={{ scale: [1, 1.1, 1] }}
//             transition={{ repeat: Infinity, duration: 2 }}
//             className="absolute top-8 right-8 px-6 py-2 rounded-full text-sm font-bold bg-yellow-400 text-black"
//           >
//             COMING SOON 🚀
//           </motion.span>

//           <h3 className="text-5xl font-black mb-8">QR Code Attendance System</h3>
//           <p className="text-xl max-w-2xl opacity-80 mb-12">
//             Students scan a secure QR code to mark attendance instantly. Integrated with FaceGuard AI for dual verification.
//           </p>
//           <div className="flex flex-wrap gap-8 text-xl font-semibold">
//             <span>⚡ Instant Scan</span>
//             <span>🔒 Secure Tokens</span>
//             <span>📱 Mobile Friendly</span>
//           </div>
//         </motion.div>
//       </section>

//       {/* CTA */}
//       <section className="container mx-auto px-6 py-32 text-center">
//         <motion.div
//           initial={{ opacity: 0, y: 100 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           className={`p-24 rounded-3xl shadow-3xl backdrop-blur-xl bg-gradient-to-r ${darkMode ? 'from-cyan-800/70 to-blue-800/70' : 'from-cyan-300 to-blue-300'
//             }`}
//         >
//           <h3 className="text-6xl font-black mb-10">Start Using FaceGuard AI Today</h3>
//           <motion.button
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.95 }}
//             onClick={() => navigate('/login')}
//             className="px-16 py-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xl font-bold shadow-2xl hover:shadow-cyan-500/50 transition"
//           >
//             Get Started Free
//           </motion.button>
//         </motion.div>
//       </section>

//       {/* ADVANCED FOOTER */}
//       <footer id="contact" className="py-20 border-t border-cyan-500/20">
//         <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
//           <div>
//             <div className="flex items-center gap-4 mb-6">
//               <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600">🔐</div>
//               <span className="text-2xl font-bold">FaceGuard AI</span>
//             </div>
//             <p className="opacity-80">Advanced AI attendance system for educational institutions.</p>
//           </div>

//           <div>
//             <h4 className="text-xl font-bold mb-6">Quick Links</h4>
//             <ul className="space-y-4 opacity-80">
//               <li><a href="#home" className="hover:text-cyan-400 transition">Home</a></li>
//               <li><a href="#features" className="hover:text-cyan-400 transition">Features</a></li>
//               <li><a href="#how" className="hover:text-cyan-400 transition">How It Works</a></li>
//             </ul>
//           </div>

//           <div>
//             <h4 className="text-xl font-bold mb-6">Features</h4>
//             <ul className="space-y-4 opacity-80">
//               <li>Face Recognition</li>
//               <li>Anti-Proxy Detection</li>
//               <li>Smart Reports</li>
//               <li>Auto Alerts</li>
//             </ul>
//           </div>

//           <div>
//             <h4 className="text-xl font-bold mb-6">Contact & Social</h4>
//             <p className="opacity-80 mb-6">Email: shahzad@example.com</p>
//             <div className="flex gap-6 text-2xl">
//               <a href="#" className="hover:text-cyan-400 transition">𝕏</a>
//               <a href="#" className="hover:text-cyan-400 transition">💼</a>
//               <a href="#" className="hover:text-cyan-400 transition">📚</a>
//             </div>
//           </div>
//         </div>

//         <div className="text-center mt-12 opacity-60">
//           © 2026 FaceGuard AI — Final Year Project by Shahzad. All rights reserved.
//         </div>
//       </footer>
//     </div>
//   )
// }

// export default LandingPage














// import React, { useRef, useEffect, useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useTheme } from '../context/ThemeContext'
// import {
//   motion,
//   useScroll,
//   useTransform,
//   useSpring,
//   useInView,
//   useMotionValue,
//   animate,
// } from 'framer-motion'
// import {
//   Brain,
//   ShieldOff,
//   BarChart3,
//   Bell,
//   Lock,
//   Menu,
//   X,
//   Users,
//   Clock,
//   CheckCircle,
//   Zap
// } from 'lucide-react'
// import heroImage from '../assets/hero.png'

// function LandingPage() {
//   const navigate = useNavigate()
//   const { darkMode, toggleDarkMode } = useTheme()
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

//   // Parallax
//   const { scrollYProgress } = useScroll()
//   const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
//   const heroY = useTransform(smoothProgress, [0, 1], [0, -150])
//   const orb1Y = useTransform(smoothProgress, [0, 1], [0, 100])
//   const orb2Y = useTransform(smoothProgress, [0, 1], [0, -150])

//   // CountUp Component
//   const CountUp = ({ end, suffix = '' }) => {
//     const ref = useRef(null)
//     const isInView = useInView(ref, { once: true })
//     const count = useMotionValue(0)
//     const rounded = useTransform(count, Math.round)

//     useEffect(() => {
//       if (isInView) {
//         animate(count, end, { duration: 2.5, ease: 'easeOut' })
//       }
//     }, [isInView, count, end])

//     return <motion.span ref={ref}>{rounded.get()}{suffix}</motion.span>
//   }

//   // Word reveal
//   const container = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
//   }

//   const child = {
//     hidden: { opacity: 0, y: 40 },
//     visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120 } },
//   }

//   const headingLine1 = 'Smarter Attendance'.split(' ')
//   const headingLine2 = 'With Face & AI'.split(' ')

//   const features = [
//     { icon: Brain, title: 'Face Recognition', desc: 'AI-based real-time attendance marking with high accuracy' },
//     { icon: ShieldOff, title: 'Anti Proxy', desc: 'Advanced detection to prevent fake or proxy attendance' },
//     { icon: BarChart3, title: 'Smart Reports', desc: 'Detailed daily, monthly & subject-wise analytics' },
//     { icon: Bell, title: 'Auto Alerts', desc: 'Automatic warnings at 75% attendance threshold' },
//   ]

//   const navLinks = [
//     { name: 'Home', href: '#home' },
//     { name: 'Features', href: '#features' },
//     { name: 'How It Works', href: '#how' },
//     { name: 'Contact', href: '#contact' },
//   ]

//   return (
//     <div className={`relative overflow-hidden min-h-screen transition-all duration-700 ${darkMode
//       ? 'bg-gradient-to-br from-[#000811] via-[#001122] to-[#001833] text-white'
//       : 'bg-gradient-to-br from-gray-50 via-blue-50 to-cyan-50 text-gray-900'
//       }`}>

//       {/* Subtle Glow Orbs */}
//       <motion.div style={{ y: orb1Y }} className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan-600/30 rounded-full blur-[120px]" />
//       <motion.div style={{ y: orb2Y }} className="absolute top-40 -right-40 w-[600px] h-[600px] bg-blue-600/30 rounded-full blur-[140px]" />

//       {/* NAVBAR */}
//       <motion.nav
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         transition={{ duration: 0.8 }}
//         className={`sticky top-0 z-50 backdrop-blur-xl border-b ${darkMode ? 'bg-black/80 border-cyan-800/30' : 'bg-white/90 border-cyan-200/50'}`}
//       >
//         <div className="container mx-auto px-6 py-5 flex justify-between items-center">
//           <div className="flex items-center gap-4">
//             <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-xl">
//               <Lock className="w-8 h-8 text-white" />
//             </div>
//             <span className="text-3xl font-extrabold tracking-tight">FaceGuard AI</span>
//           </div>

//           {/* Desktop Links */}
//           <div className="hidden lg:flex items-center gap-10">
//             {navLinks.map((link) => (
//               <a key={link.name} href={link.href} className="text-lg font-medium hover:text-cyan-400 transition">
//                 {link.name}
//               </a>
//             ))}
//           </div>

//           <div className="flex items-center gap-6">
//             <button onClick={toggleDarkMode} className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition">
//               🌗
//             </button>
//             <button
//               onClick={() => navigate('/login')}
//               className="hidden md:block px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-xl hover:shadow-cyan-500/50 hover:scale-105 transition"
//             >
//               Get Started
//             </button>

//             {/* Mobile Hamburger */}
//             <button className="lg:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
//               {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {mobileMenuOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             className={`lg:hidden absolute top-full left-0 right-0 ${darkMode ? 'bg-black/95' : 'bg-white/95'} backdrop-blur-xl border-b ${darkMode ? 'border-cyan-800/30' : 'border-cyan-200/50'}`}
//           >
//             <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
//               {navLinks.map((link) => (
//                 <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-xl font-medium hover:text-cyan-400 transition">
//                   {link.name}
//                 </a>
//               ))}
//               <button
//                 onClick={() => navigate('/login')}
//                 className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-xl"
//               >
//                 Get Started
//               </button>
//             </div>
//           </motion.div>
//         )}
//       </motion.nav>

//       {/* HERO */}
//       <section id="home" className="container mx-auto px-6 py-32 relative z-10">
//         <div className="grid lg:grid-cols-2 gap-16 items-center">
//           <motion.div
//             initial={{ opacity: 0, x: -80 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//           >
//             <motion.span
//               initial={{ opacity: 0 }}
//               whileInView={{ opacity: 1 }}
//               className="inline-block mb-8 px-6 py-3 rounded-full text-sm font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/50"
//             >
//               AI Powered Attendance System
//             </motion.span>

//             <h1 className="text-6xl lg:text-7xl font-black leading-tight mb-10">
//               <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }}>
//                 {headingLine1.map((word, i) => (
//                   <motion.span key={i} variants={child} className="inline-block mr-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
//                     {word}
//                   </motion.span>
//                 ))}
//               </motion.div>
//               <br />
//               <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }}>
//                 {headingLine2.map((word, i) => (
//                   <motion.span key={i} variants={child} className="inline-block mr-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
//                     {word}
//                   </motion.span>
//                 ))}
//               </motion.div>
//             </h1>

//             <motion.p
//               initial={{ opacity: 0 }}
//               whileInView={{ opacity: 1 }}
//               transition={{ delay: 0.4 }}
//               className={`text-xl mb-12 max-w-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
//             >
//               Automate attendance using real-time face recognition & advanced analytics. No proxies. No cheating. Fully secure & intelligent.
//             </motion.p>

//             <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} className="flex flex-wrap gap-6">
//               <button
//                 onClick={() => navigate('/login')}
//                 className="px-10 py-5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 transition"
//               >
//                 Start Free
//               </button>
//               <button className="px-10 py-5 rounded-xl border-2 border-cyan-500 font-bold hover:bg-cyan-500/10 transition">
//                 View Features
//               </button>
//             </motion.div>
//           </motion.div>

//           <motion.div style={{ y: heroY }} className="relative">
//             <motion.div
//               whileHover={{ scale: 1.05 }}
//               transition={{ type: 'spring', stiffness: 300 }}
//               className="rounded-3xl overflow-hidden shadow-2xl"
//             >
//               <img src={heroImage} alt="FaceGuard AI" className="w-full" />
//             </motion.div>
//           </motion.div>
//         </div>
//       </section>

//       {/* FEATURES */}
//       <section id="features" className="container mx-auto px-6 py-32">
//         <motion.h2
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           className="text-5xl font-extrabold text-center mb-24"
//         >
//           Powerful Features
//         </motion.h2>

//         <motion.div
//           variants={container}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//           className="grid md:grid-cols-2 lg:grid-cols-4 gap-10"
//         >
//           {features.map((f, i) => (
//             <motion.div
//               key={i}
//               variants={child}
//               whileHover={{ y: -12, scale: 1.05 }}
//               transition={{ type: 'spring', stiffness: 300 }}
//               className={`p-10 rounded-3xl border backdrop-blur-xl transition-all ${darkMode
//                 ? 'bg-white/5 border-cyan-500/30 hover:border-cyan-400'
//                 : 'bg-white/70 border-cyan-300 hover:shadow-2xl'
//                 }`}
//             >
//               <f.icon className="w-16 h-16 mb-6 text-cyan-400" />
//               <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
//               <p className={`leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{f.desc}</p>
//             </motion.div>
//           ))}
//         </motion.div>
//       </section>

//       {/* HOW IT WORKS */}
//       <section id="how" className="container mx-auto px-6 py-32">
//         <motion.h2
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           className="text-5xl font-extrabold text-center mb-24"
//         >
//           How It Works
//         </motion.h2>

//         <div className="grid md:grid-cols-4 gap-10 relative">
//           <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent hidden md:block" />
//           {[
//             { icon: Users, title: 'Register Faces', desc: 'Securely upload or capture student faces' },
//             { icon: Clock, title: 'Start Session', desc: 'Teacher initiates attendance session' },
//             { icon: Zap, title: 'AI Detects', desc: 'Real-time recognition marks attendance' },
//             { icon: CheckCircle, title: 'Get Reports', desc: 'Instant analytics & alerts generated' },
//           ].map((s, i) => (
//             <motion.div
//               key={i}
//               whileHover={{ scale: 1.05, y: -10 }}
//               className={`relative p-10 rounded-3xl border backdrop-blur-xl text-center ${darkMode ? 'bg-white/5 border-cyan-500/30' : 'bg-white/70 border-cyan-300'}`}
//             >
//               <span className="text-6xl font-black text-cyan-400 mb-6 block">{i + 1}</span>
//               <s.icon className="w-16 h-16 mx-auto mb-6 text-cyan-400" />
//               <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
//               <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{s.desc}</p>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* STATS */}
//       <section className="container mx-auto px-6 py-32">
//         <div className="grid md:grid-cols-4 gap-10">
//           {[
//             { num: 99, suffix: '%', label: 'Accuracy Rate' },
//             { num: 90, suffix: '%', label: 'Time Saved' },
//             { num: 50, suffix: '+', label: 'Institutions' },
//             { num: 100, suffix: '%', label: 'Data Security' },
//           ].map((stat, i) => (
//             <motion.div
//               key={i}
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: i * 0.1 }}
//               className={`p-12 rounded-3xl text-center backdrop-blur-xl border ${darkMode ? 'bg-white/5 border-cyan-500/30' : 'bg-white/70 border-cyan-300'}`}
//             >
//               <div className="text-7xl font-black text-cyan-400">
//                 <CountUp end={stat.num} suffix={stat.suffix} />
//               </div>
//               <p className="text-2xl mt-6 font-semibold">{stat.label}</p>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* TRUSTED BY (New Placeholder Section) */}
//       <section className="container mx-auto px-6 py-24">
//         <motion.h2
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           className="text-4xl font-bold text-center mb-16 opacity-70"
//         >
//           Trusted by Leading Institutions
//         </motion.h2>
//         <div className="flex flex-wrap justify-center items-center gap-16 opacity-50">
//           {[1, 2, 3, 4, 5].map((i) => (
//             <div key={i} className="text-3xl font-bold">Institution {i}</div>
//           ))}
//         </div>
//       </section>

//       {/* COMING SOON */}
//       <section className="container mx-auto px-6 py-32">
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           className={`relative p-20 rounded-3xl border overflow-hidden backdrop-blur-xl ${darkMode
//             ? 'bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border-cyan-500/30'
//             : 'bg-gradient-to-br from-cyan-100 to-blue-100 border-cyan-300'
//             }`}
//         >
//           <motion.span
//             animate={{ scale: [1, 1.1, 1] }}
//             transition={{ repeat: Infinity, duration: 2 }}
//             className="absolute top-8 right-8 px-6 py-3 rounded-full text-sm font-bold bg-yellow-400 text-black"
//           >
//             COMING SOON 🚀
//           </motion.span>

//           <h3 className="text-5xl font-black mb-8">QR Code Attendance System</h3>
//           <p className="text-xl max-w-3xl mb-12 opacity-80">
//             Students scan a secure QR code for instant attendance. Dual verification with FaceGuard AI.
//           </p>
//           <div className="flex flex-wrap gap-8 text-xl font-semibold">
//             <span>⚡ Instant Scan</span>
//             <span>🔒 Secure Tokens</span>
//             <span>📱 Mobile Friendly</span>
//             <span>✓ Dual Verification</span>
//           </div>
//         </motion.div>
//       </section>

//       {/* CTA */}
//       <section className="container mx-auto px-6 py-32 text-center">
//         <motion.div
//           initial={{ opacity: 0, y: 80 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           className={`p-24 rounded-3xl shadow-3xl backdrop-blur-xl bg-gradient-to-r ${darkMode ? 'from-cyan-800/60 to-blue-800/60' : 'from-cyan-400 to-blue-500'} text-white`}
//         >
//           <h3 className="text-6xl font-black mb-10">Start Using FaceGuard AI Today</h3>
//           <motion.button
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.95 }}
//             onClick={() => navigate('/login')}
//             className="px-16 py-6 rounded-xl bg-white text-cyan-600 text-xl font-bold shadow-2xl hover:shadow-cyan-300 transition"
//           >
//             Get Started Free
//           </motion.button>
//         </motion.div>
//       </section>

//       {/* FOOTER */}
//       <footer id="contact" className="py-20 border-t border-cyan-500/20">
//         <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
//           <div>
//             <div className="flex items-center gap-4 mb-6">
//               <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600">
//                 <Lock className="w-8 h-8 text-white" />
//               </div>
//               <span className="text-2xl font-bold">FaceGuard AI</span>
//             </div>
//             <p className="opacity-80">Advanced AI attendance system for educational institutions.</p>
//           </div>

//           <div>
//             <h4 className="text-xl font-bold mb-6">Quick Links</h4>
//             <ul className="space-y-4 opacity-80">
//               {navLinks.map((link) => (
//                 <li key={link.name}><a href={link.href} className="hover:text-cyan-400 transition">{link.name}</a></li>
//               ))}
//             </ul>
//           </div>

//           <div>
//             <h4 className="text-xl font-bold mb-6">Features</h4>
//             <ul className="space-y-4 opacity-80">
//               <li>Face Recognition</li>
//               <li>Anti-Proxy Detection</li>
//               <li>Smart Reports</li>
//               <li>Auto Alerts</li>
//             </ul>
//           </div>

//           <div>
//             <h4 className="text-xl font-bold mb-6">Contact</h4>
//             <p className="opacity-80 mb-6">Email: info@faceguard.ai</p>
//             <div className="flex gap-6 text-2xl">
//               <a href="#" className="hover:text-cyan-400 transition">𝕏</a>
//               <a href="#" className="hover:text-cyan-400 transition">💼</a>
//               <a href="#" className="hover:text-cyan-400 transition">📧</a>
//             </div>
//           </div>
//         </div>

//         <div className="text-center mt-12 opacity-60">
//           © 2026 FaceGuard AI — Final Year Project. All rights reserved.
//         </div>
//       </footer>
//     </div>
//   )
// }

// export default LandingPage





// import React, { useRef, useEffect, useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useTheme } from '../context/ThemeContext'
// import {
//   motion,
//   useScroll,
//   useTransform,
//   useSpring,
//   useInView,
//   useMotionValue,
//   animate,
//   AnimatePresence,
// } from 'framer-motion'
// import {
//   Brain,
//   ShieldOff,
//   BarChart3,
//   Bell,
//   Lock,
//   Menu,
//   X,
//   Users,
//   Clock,
//   Zap,
//   CheckCircle,
//   ShieldCheck,
//   Timer,
//   TrendingUp,
//   Award
// } from 'lucide-react'

// import hero1 from '../assets/hero.png'
// import hero2 from '../assets/hero2.png'
// import hero3 from '../assets/hero3.png'

// const heroImages = [hero1, hero2, hero3]

// function LandingPage() {
//   const navigate = useNavigate()
//   const { darkMode, toggleDarkMode } = useTheme()
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
//   const [currentImageIndex, setCurrentImageIndex] = useState(0)
//   const [isHovered, setIsHovered] = useState(false)

//   // Mouse position for advanced parallax/tilt
//   const mouseX = useMotionValue(0)
//   const mouseY = useMotionValue(0)

//   const handleMouseMove = (e) => {
//     const { left, top, width, height } = e.currentTarget.getBoundingClientRect()
//     mouseX.set((e.clientX - left - width / 2) / 25)
//     mouseY.set((e.clientY - top - height / 2) / 25)
//   }

//   // Auto slideshow
//   useEffect(() => {
//     if (isHovered) return
//     const interval = setInterval(() => {
//       setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
//     }, 4000)
//     return () => clearInterval(interval)
//   }, [isHovered])

//   // Scroll progress bar
//   const { scrollYProgress } = useScroll()
//   const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

//   // CountUp
//   const CountUp = ({ end, suffix = '' }) => {
//     const ref = useRef(null)
//     const isInView = useInView(ref, { once: true })
//     const count = useMotionValue(0)
//     const rounded = useTransform(count, Math.round)

//     useEffect(() => {
//       if (isInView) animate(count, end, { duration: 2.5, ease: 'easeOut' })
//     }, [isInView, count, end])

//     return <motion.span ref={ref}>{rounded.get()}{suffix}</motion.span>
//   }

//   // Letter stagger for heading
//   const letterContainer = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
//   }
//   const letterChild = {
//     hidden: { opacity: 0, y: 80 },
//     visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 14 } },
//   }
//   const headingText = "Smarter Attendance With Face & AI"

//   // Section stagger
//   const sectionVariants = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
//   }
//   const itemVariants = {
//     hidden: { opacity: 0, y: 60, scale: 0.9 },
//     visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 90 } },
//   }

//   const features = [
//     { icon: Brain, title: 'Face Recognition', desc: 'AI-based real-time attendance with highest accuracy' },
//     { icon: ShieldOff, title: 'Anti Proxy', desc: 'Advanced detection prevents fake/proxy attendance' },
//     { icon: BarChart3, title: 'Smart Reports', desc: 'Detailed daily, monthly & subject-wise analytics' },
//     { icon: Bell, title: 'Auto Alerts', desc: 'Automatic warnings at 75% attendance threshold' },
//   ]

//   const navLinks = ['Home', 'Features', 'How It Works', 'Contact']

//   return (
//     <div
//       className={`relative overflow-hidden min-h-screen transition-all duration-700 ${darkMode
//         ? 'bg-gradient-to-br from-[#000811] via-[#001122] to-[#001833] text-white'
//         : 'bg-gradient-to-br from-gray-50 via-blue-50 to-cyan-50 text-gray-900'
//         }`}
//       onMouseMove={handleMouseMove}
//     >
//       {/* Scroll Progress Bar */}
//       <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 z-50 origin-left" style={{ scaleX }} />

//       {/* Glow Orbs with mouse follow */}
//       <motion.div
//         style={{ x: mouseX, y: mouseY }}
//         className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan-600/30 rounded-full blur-[120px]"
//       />
//       <motion.div
//         style={{ x: useTransform(mouseX, (v) => -v * 0.6), y: useTransform(mouseY, (v) => -v * 0.6) }}
//         className="absolute top-40 -right-40 w-[600px] h-[600px] bg-blue-600/30 rounded-full blur-[140px]"
//       />

//       {/* NAVBAR */}
//       <motion.nav
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         className={`sticky top-0 z-50 backdrop-blur-xl border-b ${darkMode ? 'bg-black/80 border-cyan-800/30' : 'bg-white/90 border-cyan-200/50'}`}
//       >
//         <div className="container mx-auto px-6 py-5 flex justify-between items-center">
//           <div className="flex items-center gap-4">
//             <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-xl">
//               <Lock className="w-8 h-8 text-white" />
//             </div>
//             <span className="text-3xl font-extrabold tracking-tight">FaceGuard AI</span>
//           </div>

//           <div className="hidden lg:flex items-center gap-10">
//             {navLinks.map((link) => (
//               <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-lg font-medium hover:text-cyan-400 transition">
//                 {link}
//               </a>
//             ))}
//           </div>

//           <div className="flex items-center gap-6">
//             <button onClick={toggleDarkMode} className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition">🌗</button>
//             <button onClick={() => navigate('/login')} className="hidden md:block px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-xl hover:scale-105 transition">
//               Get Started
//             </button>
//             <button className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
//               {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         <AnimatePresence>
//           {mobileMenuOpen && (
//             <motion.div
//               initial={{ opacity: 0, y: -20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               className={`lg:hidden absolute top-full left-0 right-0 ${darkMode ? 'bg-black/95' : 'bg-white/95'} backdrop-blur-xl border-b ${darkMode ? 'border-cyan-800/30' : 'border-cyan-200/50'}`}
//             >
//               <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
//                 {navLinks.map((link) => (
//                   <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} onClick={() => setMobileMenuOpen(false)} className="text-xl font-medium hover:text-cyan-400 transition">
//                     {link}
//                   </a>
//                 ))}
//                 <button onClick={() => navigate('/login')} className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-xl">
//                   Get Started
//                 </button>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </motion.nav>

//       {/* HERO */}
//       <section id="home" className="container mx-auto px-6 py-32 relative z-10">
//         <div className="grid lg:grid-cols-2 gap-16 items-center">
//           <motion.div initial={{ opacity: 0, x: -80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
//             <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="inline-block mb-8 px-6 py-3 rounded-full text-sm font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/50">
//               AI Powered Attendance System
//             </motion.span>

//             <h1 className="text-6xl lg:text-8xl font-black leading-tight mb-10">
//               <motion.div variants={letterContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
//                 {headingText.split('').map((char, i) => (
//                   <motion.span
//                     key={i}
//                     variants={letterChild}
//                     className="inline-block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent"
//                   >
//                     {char === ' ' ? '\u00A0' : char}
//                   </motion.span>
//                 ))}
//               </motion.div>
//             </h1>

//             <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} className={`text-xl mb-12 max-w-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//               Automate attendance using real-time face recognition & advanced analytics. No proxies. No cheating. Fully secure & intelligent.
//             </motion.p>

//             <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} className="flex flex-wrap gap-6">
//               <button onClick={() => navigate('/login')} className="px-10 py-5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 transition">
//                 Start Free
//               </button>
//               <button className="px-10 py-5 rounded-xl border-2 border-cyan-500 font-bold hover:bg-cyan-500/10 transition">
//                 View Features
//               </button>
//             </motion.div>
//           </motion.div>

//           {/* Hero Slideshow with Tilt */}
//           <motion.div
//             style={{ rotateX: useTransform(mouseY, [-150, 150], [20, -20]), rotateY: useTransform(mouseX, [-150, 150], [-20, 20]) }}
//             onMouseEnter={() => setIsHovered(true)}
//             onMouseLeave={() => setIsHovered(false)}
//             className="relative perspective-1000"
//           >
//             <div className="rounded-3xl overflow-hidden shadow-3xl">
//               <AnimatePresence mode="wait">
//                 <motion.img
//                   key={currentImageIndex}
//                   src={heroImages[currentImageIndex]}
//                   initial={{ opacity: 0, scale: 1.15 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   exit={{ opacity: 0, scale: 0.95 }}
//                   transition={{ duration: 1.2, ease: "easeInOut" }}
//                   className="w-full object-cover"
//                 />
//               </AnimatePresence>
//             </div>

//             <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
//               {heroImages.map((_, i) => (
//                 <button
//                   key={i}
//                   onClick={() => setCurrentImageIndex(i)}
//                   className={`w-3 h-3 rounded-full transition-all ${i === currentImageIndex ? 'bg-cyan-400 w-12' : 'bg-white/60 hover:bg-white/90'}`}
//                 />
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* FEATURES */}
//       <section id="features" className="container mx-auto px-6 py-32">
//         <motion.h2 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} className="text-5xl font-extrabold text-center mb-24">
//           Powerful Features
//         </motion.h2>

//         <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
//           {features.map((f, i) => (
//             <motion.div
//               key={i}
//               variants={itemVariants}
//               whileHover={{ y: -15, scale: 1.08 }}
//               className={`p-10 rounded-3xl border backdrop-blur-xl transition-all ${darkMode ? 'bg-white/5 border-cyan-500/30 hover:border-cyan-400' : 'bg-white/70 border-cyan-300 hover:shadow-2xl'}`}
//             >
//               <f.icon className="w-16 h-16 mb-6 text-cyan-400" />
//               <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
//               <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>{f.desc}</p>
//             </motion.div>
//           ))}
//         </motion.div>
//       </section>

//       {/* HOW IT WORKS */}
//       <section id="how" className="container mx-auto px-6 py-32">
//         <motion.h2 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} className="text-5xl font-extrabold text-center mb-24">
//           How It Works
//         </motion.h2>

//         <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-4 gap-10 relative">
//           <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent hidden md:block" />
//           {[
//             { icon: Users, title: 'Register Faces', desc: 'Securely upload or capture student faces' },
//             { icon: Timer, title: 'Start Session', desc: 'Teacher initiates attendance session' },
//             { icon: Zap, title: 'AI Detects', desc: 'Real-time recognition marks attendance' },
//             { icon: CheckCircle, title: 'Get Reports', desc: 'Instant analytics & alerts generated' },
//           ].map((s, i) => (
//             <motion.div key={i} variants={itemVariants} whileHover={{ scale: 1.05, y: -10 }} className={`relative p-10 rounded-3xl border backdrop-blur-xl text-center ${darkMode ? 'bg-white/5 border-cyan-500/30' : 'bg-white/70 border-cyan-300'}`}>
//               <span className="text-6xl font-black text-cyan-400 mb-6 block">{i + 1}</span>
//               <s.icon className="w-16 h-16 mx-auto mb-6 text-cyan-400" />
//               <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
//               <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>{s.desc}</p>
//             </motion.div>
//           ))}
//         </motion.div>
//       </section>

//       {/* STATS */}
//       <section className="container mx-auto px-6 py-32">
//         <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-4 gap-10">
//           {[
//             { icon: Award, num: 99, suffix: '%', label: 'Accuracy Rate' },
//             { icon: TrendingUp, num: 90, suffix: '%', label: 'Time Saved' },
//             { icon: ShieldCheck, num: 50, suffix: '+', label: 'Institutions' },
//             { icon: Lock, num: 100, suffix: '%', label: 'Data Security' },
//           ].map((stat, i) => (
//             <motion.div key={i} variants={itemVariants} className={`p-12 rounded-3xl text-center backdrop-blur-xl border ${darkMode ? 'bg-white/5 border-cyan-500/30' : 'bg-white/70 border-cyan-300'}`}>
//               <stat.icon className="w-16 h-16 mx-auto mb-6 text-cyan-400" />
//               <div className="text-7xl font-black text-cyan-400">
//                 <CountUp end={stat.num} suffix={stat.suffix} />
//               </div>
//               <p className="text-2xl mt-6 font-semibold">{stat.label}</p>
//             </motion.div>
//           ))}
//         </motion.div>
//       </section>

//       {/* TRUSTED BY */}
//       <section className="container mx-auto px-6 py-24">
//         <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-4xl font-bold text-center mb-16 opacity-70">
//           Trusted by Leading Institutions
//         </motion.h2>
//         <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" className="flex flex-wrap justify-center items-center gap-16 opacity-50">
//           {[1, 2, 3, 4, 5].map((i) => (
//             <motion.div key={i} variants={itemVariants} className="text-3xl font-bold">Institution {i}</motion.div>
//           ))}
//         </motion.div>
//       </section>

//       {/* COMING SOON */}
//       <section className="container mx-auto px-6 py-32">
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           className={`relative p-20 rounded-3xl border overflow-hidden backdrop-blur-xl ${darkMode ? 'bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border-cyan-500/30' : 'bg-gradient-to-br from-cyan-100 to-blue-100 border-cyan-300'}`}
//         >
//           <motion.span animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute top-8 right-8 px-6 py-3 rounded-full text-sm font-bold bg-yellow-400 text-black">
//             COMING SOON 🚀
//           </motion.span>
//           <h3 className="text-5xl font-black mb-8">QR Code Attendance System</h3>
//           <p className="text-xl max-w-3xl mb-12 opacity-80">
//             Students scan a secure QR code for instant attendance. Dual verification with FaceGuard AI.
//           </p>
//           <div className="flex flex-wrap gap-8 text-xl font-semibold">
//             <span>⚡ Instant Scan</span>
//             <span>🔒 Secure Tokens</span>
//             <span>📱 Mobile Friendly</span>
//             <span>✓ Dual Verification</span>
//           </div>
//         </motion.div>
//       </section>

//       {/* CTA */}
//       <section className="container mx-auto px-6 py-32 text-center">
//         <motion.div
//           initial={{ opacity: 0, y: 80 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           className={`p-24 rounded-3xl shadow-3xl backdrop-blur-xl bg-gradient-to-r ${darkMode ? 'from-cyan-800/60 to-blue-800/60' : 'from-cyan-400 to-blue-500'} text-white`}
//         >
//           <h3 className="text-6xl font-black mb-10">Start Using FaceGuard AI Today</h3>
//           <motion.button
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.95 }}
//             onClick={() => navigate('/login')}
//             className="px-16 py-6 rounded-xl bg-white text-cyan-600 text-xl font-bold shadow-2xl hover:shadow-cyan-300 transition"
//           >
//             Get Started Free
//           </motion.button>
//         </motion.div>
//       </section>

//       {/* FOOTER */}
//       <footer id="contact" className="py-20 border-t border-cyan-500/20">
//         <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
//           <div>
//             <div className="flex items-center gap-4 mb-6">
//               <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600">
//                 <Lock className="w-8 h-8 text-white" />
//               </div>
//               <span className="text-2xl font-bold">FaceGuard AI</span>
//             </div>
//             <p className="opacity-80">Advanced AI attendance system for educational institutions.</p>
//           </div>
//           <div>
//             <h4 className="text-xl font-bold mb-6">Quick Links</h4>
//             <ul className="space-y-4 opacity-80">
//               {navLinks.map((link) => (
//                 <li key={link}><a href={`#${link.toLowerCase().replace(' ', '-')}`} className="hover:text-cyan-400 transition">{link}</a></li>
//               ))}
//             </ul>
//           </div>
//           <div>
//             <h4 className="text-xl font-bold mb-6">Features</h4>
//             <ul className="space-y-4 opacity-80">
//               <li>Face Recognition</li>
//               <li>Anti-Proxy Detection</li>
//               <li>Smart Reports</li>
//               <li>Auto Alerts</li>
//             </ul>
//           </div>
//           <div>
//             <h4 className="text-xl font-bold mb-6">Contact</h4>
//             <p className="opacity-80 mb-6">Email: info@faceguard.ai</p>
//             <div className="flex gap-6 text-2xl">
//               <a href="#" className="hover:text-cyan-400 transition">𝕏</a>
//               <a href="#" className="hover:text-cyan-400 transition">💼</a>
//               <a href="#" className="hover:text-cyan-400 transition">📧</a>
//             </div>
//           </div>
//         </div>
//         <div className="text-center mt-12 opacity-60">
//           © 2026 FaceGuard AI — Final Year Project. All rights reserved.
//         </div>
//       </footer>
//     </div>
//   )
// }

// export default LandingPage






// import React, { useRef, useEffect, useState, useCallback } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useTheme } from '../context/ThemeContext'
// import {
//   motion,
//   useScroll,
//   useTransform,
//   useSpring,
//   useInView,
//   useMotionValue,
//   animate,
//   AnimatePresence,
// } from 'framer-motion'
// import {
//   Brain,
//   ShieldOff,
//   BarChart3,
//   Bell,
//   Lock,
//   Menu,
//   X,
//   Users,
//   Timer,
//   Zap,
//   CheckCircle,
//   Award,
//   TrendingUp,
//   ShieldCheck
// } from 'lucide-react'

// // Particles
// import Particles from "@tsparticles/react";
// import { loadSlim } from "@tsparticles/slim";

// // Hero Images
// import hero1 from '../assets/hero.png'
// import hero2 from '../assets/hero2.png'
// import hero3 from '../assets/hero3.png'

// const heroImages = [hero1, hero2, hero3]

// function LandingPage() {
//   const navigate = useNavigate()
//   const { darkMode, toggleDarkMode } = useTheme()
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
//   const [currentImageIndex, setCurrentImageIndex] = useState(0)
//   const [isHovered, setIsHovered] = useState(false)

//   // Mouse position
//   const mouseX = useMotionValue(0)
//   const mouseY = useMotionValue(0)

//   const handleMouseMove = (e) => {
//     const { left, top, width, height } = e.currentTarget.getBoundingClientRect()
//     mouseX.set((e.clientX - left - width / 2) / 25)
//     mouseY.set((e.clientY - top - height / 2) / 25)
//   }

//   // Auto slideshow
//   useEffect(() => {
//     if (isHovered) return
//     const interval = setInterval(() => {
//       setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
//     }, 4000)
//     return () => clearInterval(interval)
//   }, [isHovered])

//   // Particles init
//   const particlesInit = useCallback(async (engine) => {
//     await loadSlim(engine);
//   }, []);

//   // Particles options
//   const particlesOptions = {
//     background: { color: { value: "transparent" } },
//     fpsLimit: 120,
//     interactivity: {
//       events: { onHover: { enable: true, mode: "repulse" }, resize: true },
//       modes: { repulse: { distance: 100, duration: 0.4 } },
//     },
//     particles: {
//       color: { value: darkMode ? "#06b6d4" : "#0891b2" },
//       links: {
//         enable: true,
//         distance: 150,
//         color: darkMode ? "#06b6d4" : "#0891b2",
//         opacity: 0.3,
//         width: 1,
//       },
//       move: { enable: true, speed: 2 },
//       number: { density: { enable: true, area: 800 }, value: 80 },
//       opacity: { value: 0.5 },
//       shape: { type: "circle" },
//       size: { value: { min: 1, max: 4 } },
//     },
//     detectRetina: true,
//   };

//   // Scroll progress
//   const { scrollYProgress } = useScroll()
//   const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

//   // CountUp
//   const CountUp = ({ end, suffix = '' }) => {
//     const ref = useRef(null)
//     const isInView = useInView(ref, { once: true })
//     const count = useMotionValue(0)
//     const rounded = useTransform(count, Math.round)

//     useEffect(() => {
//       if (isInView) animate(count, end, { duration: 2.5, ease: 'easeOut' })
//     }, [isInView, count, end])

//     return <motion.span ref={ref}>{rounded.get()}{suffix}</motion.span>
//   }

//   // Letter stagger
//   const letterContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06 } } }
//   const letterChild = { hidden: { opacity: 0, y: 80 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 14 } } }
//   const headingText = "Smarter Attendance With Face & AI"

//   // Section stagger
//   const sectionVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } } }
//   const itemVariants = { hidden: { opacity: 0, y: 60, scale: 0.9 }, visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 90 } } }

//   const features = [
//     { icon: Brain, title: 'Face Recognition', desc: 'AI-based real-time attendance with highest accuracy' },
//     { icon: ShieldOff, title: 'Anti Proxy', desc: 'Advanced detection prevents fake/proxy attendance' },
//     { icon: BarChart3, title: 'Smart Reports', desc: 'Detailed daily, monthly & subject-wise analytics' },
//     { icon: Bell, title: 'Auto Alerts', desc: 'Automatic warnings at 75% attendance threshold' },
//   ]

//   const navLinks = ['Home', 'Features', 'How It Works', 'Contact']

//   return (
//     <div
//       className={`relative overflow-hidden min-h-screen transition-all duration-700 ${darkMode ? 'bg-gradient-to-br from-[#000811] via-[#001122] to-[#001833] text-white' : 'bg-gradient-to-br from-gray-50 via-blue-50 to-cyan-50 text-gray-900'}`}
//       onMouseMove={handleMouseMove}
//     >
//       {/* PARTICLES BACKGROUND */}
//       <Particles id="tsparticles" init={particlesInit} options={particlesOptions} className="absolute inset-0 -z-10" />

//       {/* Scroll Progress Bar */}
//       <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 z-50 origin-left" style={{ scaleX }} />

//       {/* Glow Orbs */}
//       <motion.div style={{ x: mouseX, y: mouseY }} className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan-600/30 rounded-full blur-[120px]" />
//       <motion.div style={{ x: useTransform(mouseX, (v) => -v * 0.6), y: useTransform(mouseY, (v) => -v * 0.6) }} className="absolute top-40 -right-40 w-[600px] h-[600px] bg-blue-600/30 rounded-full blur-[140px]" />

//       {/* NAVBAR */}
//       <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} className={`sticky top-0 z-50 backdrop-blur-xl border-b ${darkMode ? 'bg-black/80 border-cyan-800/30' : 'bg-white/90 border-cyan-200/50'}`}>
//         <div className="container mx-auto px-6 py-5 flex justify-between items-center">
//           <div className="flex items-center gap-4">
//             <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-xl">
//               <Lock className="w-8 h-8 text-white" />
//             </div>
//             <span className="text-3xl font-extrabold tracking-tight">FaceGuard AI</span>
//           </div>

//           <div className="hidden lg:flex items-center gap-10">
//             {navLinks.map((link) => (
//               <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-lg font-medium hover:text-cyan-400 transition">{link}</a>
//             ))}
//           </div>

//           <div className="flex items-center gap-6">
//             <button onClick={toggleDarkMode} className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition">🌗</button>
//             <button onClick={() => navigate('/login')} className="hidden md:block px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-xl hover:scale-105 transition">
//               Get Started
//             </button>
//             <button className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
//               {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
//             </button>
//           </div>
//         </div>

//         <AnimatePresence>
//           {mobileMenuOpen && (
//             <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className={`lg:hidden absolute top-full left-0 right-0 ${darkMode ? 'bg-black/95' : 'bg-white/95'} backdrop-blur-xl border-b ${darkMode ? 'border-cyan-800/30' : 'border-cyan-200/50'}`}>
//               <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
//                 {navLinks.map((link) => (
//                   <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} onClick={() => setMobileMenuOpen(false)} className="text-xl font-medium hover:text-cyan-400 transition">{link}</a>
//                 ))}
//                 <button onClick={() => navigate('/login')} className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-xl">
//                   Get Started
//                 </button>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </motion.nav>

//       {/* HERO */}
//       <section id="home" className="container mx-auto px-6 py-32 relative z-10">
//         <div className="grid lg:grid-cols-2 gap-16 items-center">
//           <motion.div initial={{ opacity: 0, x: -80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
//             <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="inline-block mb-8 px-6 py-3 rounded-full text-sm font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/50">
//               AI Powered Attendance System
//             </motion.span>

//             <h1 className="text-6xl lg:text-8xl font-black leading-tight mb-10">
//               <motion.div variants={letterContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
//                 {headingText.split('').map((char, i) => (
//                   <motion.span key={i} variants={letterChild} className="inline-block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
//                     {char === ' ' ? '\u00A0' : char}
//                   </motion.span>
//                 ))}
//               </motion.div>
//             </h1>

//             <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} className={`text-xl mb-12 max-w-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//               Automate attendance using real-time face recognition & advanced analytics. No proxies. No cheating. Fully secure & intelligent.
//             </motion.p>

//             <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} className="flex flex-wrap gap-6">
//               <button onClick={() => navigate('/login')} className="px-10 py-5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 transition">
//                 Start Free
//               </button>
//               <button className="px-10 py-5 rounded-xl border-2 border-cyan-500 font-bold hover:bg-cyan-500/10 transition">
//                 View Features
//               </button>
//             </motion.div>
//           </motion.div>

//           <motion.div
//             style={{ rotateX: useTransform(mouseY, [-150, 150], [20, -20]), rotateY: useTransform(mouseX, [-150, 150], [-20, 20]) }}
//             onMouseEnter={() => setIsHovered(true)}
//             onMouseLeave={() => setIsHovered(false)}
//             className="relative perspective-1000"
//           >
//             <div className="rounded-3xl overflow-hidden shadow-3xl">
//               <AnimatePresence mode="wait">
//                 <motion.img
//                   key={currentImageIndex}
//                   src={heroImages[currentImageIndex]}
//                   initial={{ opacity: 0, scale: 1.15 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   exit={{ opacity: 0, scale: 0.95 }}
//                   transition={{ duration: 1.2, ease: "easeInOut" }}
//                   className="w-full object-cover"
//                 />
//               </AnimatePresence>
//             </div>

//             <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
//               {heroImages.map((_, i) => (
//                 <button key={i} onClick={() => setCurrentImageIndex(i)} className={`w-3 h-3 rounded-full transition-all ${i === currentImageIndex ? 'bg-cyan-400 w-12' : 'bg-white/60 hover:bg-white/90'}`} />
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* Baqi sections same as previous final version - Features, How It Works, Stats, Trusted By, Coming Soon, CTA, Footer */}
//       {/* (Yeh neeche paste kar de jo main ne pehle diya tha - space ke wajah se yahan short rakha, lekin tu poora use kar) */}

//       {/* FEATURES */}
//       <section id="features" className="container mx-auto px-6 py-32">
//         <motion.h2 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} className="text-5xl font-extrabold text-center mb-24">Powerful Features</motion.h2>
//         <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
//           {features.map((f, i) => (
//             <motion.div key={i} variants={itemVariants} whileHover={{ y: -15, scale: 1.08 }} className={`p-10 rounded-3xl border backdrop-blur-xl transition-all ${darkMode ? 'bg-white/5 border-cyan-500/30 hover:border-cyan-400' : 'bg-white/70 border-cyan-300 hover:shadow-2xl'}`}>
//               <f.icon className="w-16 h-16 mb-6 text-cyan-400" />
//               <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
//               <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>{f.desc}</p>
//             </motion.div>
//           ))}
//         </motion.div>
//       </section>

//       {/* HOW IT WORKS, STATS, TRUSTED BY, COMING SOON, CTA, FOOTER - pehle wale final code se copy kar le */}

//     </div>
//   )
// }

// export default LandingPage




// import React, { useRef, useEffect, useState, useCallback } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useTheme } from '../context/ThemeContext'
// import {
//   motion,
//   useScroll,
//   useTransform,
//   useSpring,
//   useInView,
//   useMotionValue,
//   animate,
//   AnimatePresence,
// } from 'framer-motion'
// import {
//   Brain,
//   ShieldOff,
//   BarChart3,
//   Bell,
//   Lock,
//   Menu,
//   X,
//   Users,
//   Timer,
//   Zap,
//   CheckCircle,
//   Award,
//   TrendingUp,
//   ShieldCheck
// } from 'lucide-react'

// // Particles
// import Particles from "@tsparticles/react"
// import { loadSlim } from "@tsparticles/slim"

// // Hero Images
// import hero1 from '../assets/hero.png'
// import hero2 from '../assets/hero2.png'
// import hero3 from '../assets/hero3.png'

// const heroImages = [hero1, hero2, hero3]

// function LandingPage() {
//   const navigate = useNavigate()
//   const { darkMode, toggleDarkMode } = useTheme()
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
//   const [currentImageIndex, setCurrentImageIndex] = useState(0)
//   const [isHovered, setIsHovered] = useState(false)

//   // Mouse position for parallax/tilt
//   const mouseX = useMotionValue(0)
//   const mouseY = useMotionValue(0)

//   const handleMouseMove = (e) => {
//     const { left, top, width, height } = e.currentTarget.getBoundingClientRect()
//     mouseX.set((e.clientX - left - width / 2) / 25)
//     mouseY.set((e.clientY - top - height / 2) / 25)
//   }

//   // Auto slideshow
//   useEffect(() => {
//     if (isHovered) return
//     const interval = setInterval(() => {
//       setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
//     }, 4000)
//     return () => clearInterval(interval)
//   }, [isHovered])

//   // Particles init
//   const particlesInit = useCallback(async (engine) => {
//     await loadSlim(engine)
//   }, [])

//   // Particles options
//   const particlesOptions = {
//     background: { color: { value: "transparent" } },
//     fpsLimit: 120,
//     interactivity: {
//       events: { onHover: { enable: true, mode: "repulse" }, resize: true },
//       modes: { repulse: { distance: 100, duration: 0.4 } },
//     },
//     particles: {
//       color: { value: darkMode ? "#06b6d4" : "#0891b2" },
//       links: {
//         enable: true,
//         distance: 150,
//         color: darkMode ? "#06b6d4" : "#0891b2",
//         opacity: 0.3,
//         width: 1,
//       },
//       move: { enable: true, speed: 2 },
//       number: { density: { enable: true, area: 800 }, value: 80 },
//       opacity: { value: 0.5 },
//       shape: { type: "circle" },
//       size: { value: { min: 1, max: 4 } },
//     },
//     detectRetina: true,
//   }

//   // Scroll progress bar
//   const { scrollYProgress } = useScroll()
//   const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

//   // CountUp
//   const CountUp = ({ end, suffix = '' }) => {
//     const ref = useRef(null)
//     const isInView = useInView(ref, { once: true })
//     const count = useMotionValue(0)
//     const rounded = useTransform(count, Math.round)

//     useEffect(() => {
//       if (isInView) animate(count, end, { duration: 2.5, ease: 'easeOut' })
//     }, [isInView, count, end])

//     return <motion.span ref={ref}>{rounded.get()}{suffix}</motion.span>
//   }

//   // Letter stagger heading
//   const letterContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06 } } }
//   const letterChild = { hidden: { opacity: 0, y: 80 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 14 } } }
//   const headingText = "Smarter Attendance With Face & AI"

//   // Section stagger
//   const sectionVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } } }
//   const itemVariants = { hidden: { opacity: 0, y: 60, scale: 0.9 }, visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 90 } } }

//   const features = [
//     { icon: Brain, title: 'Face Recognition', desc: 'AI-based real-time attendance with highest accuracy' },
//     { icon: ShieldOff, title: 'Anti Proxy', desc: 'Advanced detection prevents fake/proxy attendance' },
//     { icon: BarChart3, title: 'Smart Reports', desc: 'Detailed daily, monthly & subject-wise analytics' },
//     { icon: Bell, title: 'Auto Alerts', desc: 'Automatic warnings at 75% attendance threshold' },
//   ]

//   const navLinks = ['Home', 'Features', 'How It Works', 'Contact']

//   return (
//     <div
//       className={`relative overflow-hidden min-h-screen transition-all duration-700 ${darkMode ? 'bg-gradient-to-br from-[#000811] via-[#001122] to-[#001833] text-white' : 'bg-gradient-to-br from-gray-50 via-blue-50 to-cyan-50 text-gray-900'}`}
//       onMouseMove={handleMouseMove}
//     >
//       {/* PARTICLES BACKGROUND */}
//       <Particles id="tsparticles" init={particlesInit} options={particlesOptions} className="absolute inset-0 -z-10" />

//       {/* Scroll Progress Bar */}
//       <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 z-50 origin-left" style={{ scaleX }} />

//       {/* Glow Orbs */}
//       <motion.div style={{ x: mouseX, y: mouseY }} className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan-600/30 rounded-full blur-[120px]" />
//       <motion.div style={{ x: useTransform(mouseX, (v) => -v * 0.6), y: useTransform(mouseY, (v) => -v * 0.6) }} className="absolute top-40 -right-40 w-[600px] h-[600px] bg-blue-600/30 rounded-full blur-[140px]" />

//       {/* NAVBAR */}
//       <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} className={`sticky top-0 z-50 backdrop-blur-xl border-b ${darkMode ? 'bg-black/80 border-cyan-800/30' : 'bg-white/90 border-cyan-200/50'}`}>
//         <div className="container mx-auto px-6 py-5 flex justify-between items-center">
//           <div className="flex items-center gap-4">
//             <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-xl">
//               <Lock className="w-8 h-8 text-white" />
//             </div>
//             <span className="text-3xl font-extrabold tracking-tight">FaceGuard AI</span>
//           </div>

//           <div className="hidden lg:flex items-center gap-10">
//             {navLinks.map((link) => (
//               <a key={link} href={`#${link.toLowerCase().replace(/ /g, '-')}`} className="text-lg font-medium hover:text-cyan-400 transition">{link}</a>
//             ))}
//           </div>

//           <div className="flex items-center gap-6">
//             <button onClick={toggleDarkMode} className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition">🌗</button>
//             <button onClick={() => navigate('/login')} className="hidden md:block px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-xl hover:scale-105 transition">
//               Get Started
//             </button>
//             <button className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
//               {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
//             </button>
//           </div>
//         </div>

//         <AnimatePresence>
//           {mobileMenuOpen && (
//             <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className={`lg:hidden absolute top-full left-0 right-0 ${darkMode ? 'bg-black/95' : 'bg-white/95'} backdrop-blur-xl border-b ${darkMode ? 'border-cyan-800/30' : 'border-cyan-200/50'}`}>
//               <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
//                 {navLinks.map((link) => (
//                   <a key={link} href={`#${link.toLowerCase().replace(/ /g, '-')}`} onClick={() => setMobileMenuOpen(false)} className="text-xl font-medium hover:text-cyan-400 transition">{link}</a>
//                 ))}
//                 <button onClick={() => navigate('/login')} className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-xl">
//                   Get Started
//                 </button>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </motion.nav>

//       {/* HERO */}
//       <section id="home" className="container mx-auto px-6 py-32 relative z-10">
//         <div className="grid lg:grid-cols-2 gap-16 items-center">
//           <motion.div initial={{ opacity: 0, x: -80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
//             <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="inline-block mb-8 px-6 py-3 rounded-full text-sm font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/50">
//               AI Powered Attendance System
//             </motion.span>

//             <h1 className="text-6xl lg:text-8xl font-black leading-tight mb-10">
//               <motion.div variants={letterContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
//                 {headingText.split('').map((char, i) => (
//                   <motion.span key={i} variants={letterChild} className="inline-block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
//                     {char === ' ' ? '\u00A0' : char}
//                   </motion.span>
//                 ))}
//               </motion.div>
//             </h1>

//             <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} className={`text-xl mb-12 max-w-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//               Automate attendance using real-time face recognition & advanced analytics. No proxies. No cheating. Fully secure & intelligent.
//             </motion.p>

//             <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} className="flex flex-wrap gap-6">
//               <button onClick={() => navigate('/login')} className="px-10 py-5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 transition">
//                 Start Free
//               </button>
//               <button className="px-10 py-5 rounded-xl border-2 border-cyan-500 font-bold hover:bg-cyan-500/10 transition">
//                 View Features
//               </button>
//             </motion.div>
//           </motion.div>

//           <motion.div
//             style={{ rotateX: useTransform(mouseY, [-150, 150], [20, -20]), rotateY: useTransform(mouseX, [-150, 150], [-20, 20]) }}
//             onMouseEnter={() => setIsHovered(true)}
//             onMouseLeave={() => setIsHovered(false)}
//             className="relative perspective-1000"
//           >
//             <div className="rounded-3xl overflow-hidden shadow-3xl">
//               <AnimatePresence mode="wait">
//                 <motion.img
//                   key={currentImageIndex}
//                   src={heroImages[currentImageIndex]}
//                   initial={{ opacity: 0, scale: 1.15 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   exit={{ opacity: 0, scale: 0.95 }}
//                   transition={{ duration: 1.2, ease: "easeInOut" }}
//                   className="w-full object-cover"
//                 />
//               </AnimatePresence>
//             </div>

//             <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
//               {heroImages.map((_, i) => (
//                 <button key={i} onClick={() => setCurrentImageIndex(i)} className={`w-3 h-3 rounded-full transition-all ${i === currentImageIndex ? 'bg-cyan-400 w-12' : 'bg-white/60 hover:bg-white/90'}`} />
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* FEATURES */}
//       <section id="features" className="container mx-auto px-6 py-32">
//         <motion.h2 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} className="text-5xl font-extrabold text-center mb-24">Powerful Features</motion.h2>
//         <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
//           {features.map((f, i) => (
//             <motion.div key={i} variants={itemVariants} whileHover={{ y: -15, scale: 1.08 }} className={`p-10 rounded-3xl border backdrop-blur-xl transition-all ${darkMode ? 'bg-white/5 border-cyan-500/30 hover:border-cyan-400' : 'bg-white/70 border-cyan-300 hover:shadow-2xl'}`}>
//               <f.icon className="w-16 h-16 mb-6 text-cyan-400" />
//               <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
//               <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>{f.desc}</p>
//             </motion.div>
//           ))}
//         </motion.div>
//       </section>

//       {/* HOW IT WORKS */}
//       <section id="how-it-works" className="container mx-auto px-6 py-32">
//         <motion.h2 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} className="text-5xl font-extrabold text-center mb-24">How It Works</motion.h2>
//         <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-4 gap-10 relative">
//           <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent hidden md:block" />
//           {[
//             { icon: Users, title: 'Register Faces', desc: 'Securely upload or capture student faces' },
//             { icon: Timer, title: 'Start Session', desc: 'Teacher initiates attendance session' },
//             { icon: Zap, title: 'AI Detects', desc: 'Real-time recognition marks attendance' },
//             { icon: CheckCircle, title: 'Get Reports', desc: 'Instant analytics & alerts generated' },
//           ].map((s, i) => (
//             <motion.div key={i} variants={itemVariants} whileHover={{ scale: 1.05, y: -10 }} className={`relative p-10 rounded-3xl border backdrop-blur-xl text-center ${darkMode ? 'bg-white/5 border-cyan-500/30' : 'bg-white/70 border-cyan-300'}`}>
//               <span className="text-6xl font-black text-cyan-400 mb-6 block">{i + 1}</span>
//               <s.icon className="w-16 h-16 mx-auto mb-6 text-cyan-400" />
//               <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
//               <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>{s.desc}</p>
//             </motion.div>
//           ))}
//         </motion.div>
//       </section>

//       {/* STATS */}
//       <section className="container mx-auto px-6 py-32">
//         <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-4 gap-10">
//           {[
//             { icon: Award, num: 99, suffix: '%', label: 'Accuracy Rate' },
//             { icon: TrendingUp, num: 90, suffix: '%', label: 'Time Saved' },
//             { icon: ShieldCheck, num: 50, suffix: '+', label: 'Institutions' },
//             { icon: Lock, num: 100, suffix: '%', label: 'Data Security' },
//           ].map((stat, i) => (
//             <motion.div key={i} variants={itemVariants} className={`p-12 rounded-3xl text-center backdrop-blur-xl border ${darkMode ? 'bg-white/5 border-cyan-500/30' : 'bg-white/70 border-cyan-300'}`}>
//               <stat.icon className="w-16 h-16 mx-auto mb-6 text-cyan-400" />
//               <div className="text-7xl font-black text-cyan-400">
//                 <CountUp end={stat.num} suffix={stat.suffix} />
//               </div>
//               <p className="text-2xl mt-6 font-semibold">{stat.label}</p>
//             </motion.div>
//           ))}
//         </motion.div>
//       </section>



//       {/* COMING SOON */}
//       <section className="container mx-auto px-6 py-32">
//         <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} className={`relative p-20 rounded-3xl border overflow-hidden backdrop-blur-xl ${darkMode ? 'bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border-cyan-500/30' : 'bg-gradient-to-br from-cyan-100 to-blue-100 border-cyan-300'}`}>
//           <motion.span animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute top-8 right-8 px-6 py-3 rounded-full text-sm font-bold bg-yellow-400 text-black">
//             COMING SOON 🚀
//           </motion.span>
//           <h3 className="text-5xl font-black mb-8">QR Code Attendance System</h3>
//           <p className="text-xl max-w-3xl mb-12 opacity-80">Students scan a secure QR code for instant attendance. Dual verification with FaceGuard AI.</p>
//           <div className="flex flex-wrap gap-8 text-xl font-semibold">
//             <span>⚡ Instant Scan</span>
//             <span>🔒 Secure Tokens</span>
//             <span>📱 Mobile Friendly</span>
//             <span>✓ Dual Verification</span>
//           </div>
//         </motion.div>
//       </section>

//       {/* CTA */}
//       <section className="container mx-auto px-6 py-32 text-center">
//         <motion.div initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} className={`p-24 rounded-3xl shadow-3xl backdrop-blur-xl bg-gradient-to-r ${darkMode ? 'from-cyan-800/60 to-blue-800/60' : 'from-cyan-400 to-blue-500'} text-white`}>
//           <h3 className="text-6xl font-black mb-10">Start Using FaceGuard AI Today</h3>
//           <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} onClick={() => navigate('/login')} className="px-16 py-6 rounded-xl bg-white text-cyan-600 text-xl font-bold shadow-2xl hover:shadow-cyan-300 transition">
//             Get Started Free
//           </motion.button>
//         </motion.div>
//       </section>

//       {/* FOOTER */}
//       <footer id="contact" className="py-20 border-t border-cyan-500/20">
//         <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
//           <div>
//             <div className="flex items-center gap-4 mb-6">
//               <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600">
//                 <Lock className="w-8 h-8 text-white" />
//               </div>
//               <span className="text-2xl font-bold">FaceGuard AI</span>
//             </div>
//             <p className="opacity-80">Advanced AI attendance system for educational institutions.</p>
//           </div>
//           <div>
//             <h4 className="text-xl font-bold mb-6">Quick Links</h4>
//             <ul className="space-y-4 opacity-80">
//               {navLinks.map((link) => (
//                 <li key={link}><a href={`#${link.toLowerCase().replace(/ /g, '-')}`} className="hover:text-cyan-400 transition">{link}</a></li>
//               ))}
//             </ul>
//           </div>
//           <div>
//             <h4 className="text-xl font-bold mb-6">Features</h4>
//             <ul className="space-y-4 opacity-80">
//               <li>Face Recognition</li>
//               <li>Anti-Proxy Detection</li>
//               <li>Smart Reports</li>
//               <li>Auto Alerts</li>
//             </ul>
//           </div>
//           <div>
//             <h4 className="text-xl font-bold mb-6">Contact</h4>
//             <p className="opacity-80 mb-6">Email: info@faceguard.ai</p>
//             <div className="flex gap-6 text-2xl">
//               <a href="#" className="hover:text-cyan-400 transition">𝕏</a>
//               <a href="#" className="hover:text-cyan-400 transition">💼</a>
//               <a href="#" className="hover:text-cyan-400 transition">📧</a>
//             </div>
//           </div>
//         </div>
//         <div className="text-center mt-12 opacity-60">
//           © 2026 FaceGuard AI — Final Year Project. All rights reserved.
//         </div>
//       </footer>
//     </div>
//   )
// }

// export default LandingPage




// import React, { useRef, useEffect, useState, useCallback } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useTheme } from '../context/ThemeContext'
// import {
//   motion,
//   useScroll,
//   useTransform,
//   useSpring,
//   useInView,
//   useMotionValue,
//   animate,
//   AnimatePresence,
// } from 'framer-motion'
// import {
//   Brain,
//   ShieldOff,
//   BarChart3,
//   Bell,
//   Lock,
//   Menu,
//   X,
//   Users,
//   Timer,
//   Zap,
//   CheckCircle,
//   Award,
//   TrendingUp,
//   ShieldCheck,
// } from 'lucide-react'

// import Particles from '@tsparticles/react'
// import { loadSlim } from '@tsparticles/slim'

// import hero1 from '../assets/hero.png'
// import hero2 from '../assets/hero2.png'
// import hero3 from '../assets/hero3.png'

// const heroImages = [hero1, hero2, hero3]

// /* ================= COUNT UP FIXED ================= */
// const CountUp = ({ end, suffix = '' }) => {
//   const ref = useRef(null)
//   const inView = useInView(ref, { once: true })
//   const count = useMotionValue(0)
//   const rounded = useTransform(count, (v) => Math.round(v))

//   useEffect(() => {
//     if (inView) {
//       animate(count, end, {
//         duration: 2.5,
//         ease: 'easeOut',
//       })
//     }
//   }, [inView, end])

//   return (
//     <motion.span ref={ref} className="inline-flex">
//       <motion.span>{rounded}</motion.span>
//       {suffix}
//     </motion.span>
//   )
// }
// /* ================================================= */

// function LandingPage() {
//   const navigate = useNavigate()
//   const { darkMode, toggleDarkMode } = useTheme()

//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
//   const [currentImageIndex, setCurrentImageIndex] = useState(0)
//   const [isHovered, setIsHovered] = useState(false)

//   const mouseX = useMotionValue(0)
//   const mouseY = useMotionValue(0)

//   const handleMouseMove = useCallback((e) => {
//     const rect = e.currentTarget.getBoundingClientRect()
//     mouseX.set((e.clientX - rect.left - rect.width / 2) / 30)
//     mouseY.set((e.clientY - rect.top - rect.height / 2) / 30)
//   }, [])

//   useEffect(() => {
//     if (isHovered) return
//     const interval = setInterval(() => {
//       setCurrentImageIndex((p) => (p + 1) % heroImages.length)
//     }, 4000)
//     return () => clearInterval(interval)
//   }, [isHovered])

//   const particlesInit = useCallback(async (engine) => {
//     await loadSlim(engine)
//   }, [])

//   const particlesOptions = {
//     background: { color: { value: 'transparent' } },
//     fpsLimit: 120,
//     interactivity: {
//       events: { onHover: { enable: true, mode: 'repulse' }, resize: true },
//       modes: { repulse: { distance: 100, duration: 0.4 } },
//     },
//     particles: {
//       color: { value: darkMode ? '#06b6d4' : '#0891b2' },
//       links: {
//         enable: true,
//         distance: 150,
//         color: darkMode ? '#06b6d4' : '#0891b2',
//         opacity: 0.3,
//       },
//       move: { enable: true, speed: 2 },
//       number: { value: 80, density: { enable: true, area: 800 } },
//       opacity: { value: 0.5 },
//       size: { value: { min: 1, max: 4 } },
//     },
//     detectRetina: true,
//   }

//   const { scrollYProgress } = useScroll()
//   const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

//   const features = [
//     { icon: Brain, title: 'Face Recognition', desc: 'AI powered real-time recognition system' },
//     { icon: ShieldOff, title: 'Anti Proxy', desc: 'Detects fake & proxy attendance' },
//     { icon: BarChart3, title: 'Smart Reports', desc: 'Daily, monthly & subject analytics' },
//     { icon: Bell, title: 'Auto Alerts', desc: 'Attendance threshold notifications' },
//   ]

//   return (
//     <div
//       onMouseMove={handleMouseMove}
//       className={`relative min-h-screen overflow-hidden ${darkMode
//         ? 'bg-gradient-to-br from-[#000811] via-[#001122] to-[#001833] text-white'
//         : 'bg-gradient-to-br from-gray-50 via-blue-50 to-cyan-50 text-gray-900'
//         }`}
//     >
//       <Particles init={particlesInit} options={particlesOptions} className="absolute inset-0 -z-10" />

//       <motion.div
//         className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 z-50 origin-left"
//         style={{ scaleX }}
//       />

//       {/* NAVBAR */}
//       <nav className="sticky top-0 z-50 backdrop-blur-xl bg-black/70 border-b border-cyan-500/20">
//         <div className="container mx-auto px-6 py-4 flex justify-between items-center">
//           <div className="flex items-center gap-4">
//             <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600">
//               <Lock className="text-white" />
//             </div>
//             <span className="text-2xl font-extrabold">FaceGuard AI</span>
//           </div>

//           <div className="flex items-center gap-4">
//             <button onClick={toggleDarkMode} className="px-3 py-2 rounded-lg bg-white/10">
//               🌗
//             </button>
//             <button
//               onClick={() => navigate('/login')}
//               className="hidden md:block px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-bold text-white"
//             >
//               Get Started
//             </button>
//             <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden">
//               {mobileMenuOpen ? <X /> : <Menu />}
//             </button>
//           </div>
//         </div>
//       </nav>

//       {/* HERO */}
//       <section className="container mx-auto px-6 py-32 grid lg:grid-cols-2 gap-20 items-center">
//         <div>
//           <span className="inline-block mb-6 px-5 py-2 rounded-full bg-cyan-500/20 text-cyan-400 font-semibold">
//             AI Powered Attendance System
//           </span>
//           <h1 className="text-6xl lg:text-7xl font-black leading-tight mb-8 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
//             Smarter Attendance With Face & AI
//           </h1>
//           <p className="text-xl opacity-80 mb-10 max-w-xl">
//             Secure, fast and intelligent attendance management system for universities and institutions.
//           </p>
//           <button
//             onClick={() => navigate('/login')}
//             className="px-10 py-5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold"
//           >
//             Start Free (University Edition)
//           </button>
//         </div>

//         <motion.div
//           onMouseEnter={() => setIsHovered(true)}
//           onMouseLeave={() => setIsHovered(false)}
//           style={{
//             rotateX: useTransform(mouseY, [-150, 150], [20, -20]),
//             rotateY: useTransform(mouseX, [-150, 150], [-20, 20]),
//           }}
//           className="rounded-3xl overflow-hidden shadow-2xl"
//         >
//           <AnimatePresence mode="wait">
//             <motion.img
//               key={currentImageIndex}
//               src={heroImages[currentImageIndex]}
//               className="w-full object-cover"
//               initial={{ opacity: 0, scale: 1.1 }}
//               animate={{ opacity: 1, scale: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 1 }}
//             />
//           </AnimatePresence>
//         </motion.div>
//       </section>

//       {/* FEATURES */}
//       <section className="container mx-auto px-6 py-32">
//         <h2 className="text-5xl font-extrabold text-center mb-20">Powerful Features</h2>
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
//           {features.map((f, i) => (
//             <div
//               key={i}
//               className="p-10 rounded-3xl border border-cyan-500/30 bg-white/5 backdrop-blur-xl hover:scale-105 transition"
//             >
//               <f.icon className="w-14 h-14 text-cyan-400 mb-6" />
//               <h3 className="text-2xl font-bold mb-3">{f.title}</h3>
//               <p className="opacity-80">{f.desc}</p>
//               <span className="block mt-4 text-sm text-cyan-400 font-semibold">AI Verified ✓</span>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* STATS */}
//       <section className="container mx-auto px-6 py-32 grid md:grid-cols-4 gap-10 text-center">
//         {[
//           { icon: Award, num: 99, suffix: '%', label: 'Accuracy' },
//           { icon: TrendingUp, num: 90, suffix: '%', label: 'Time Saved' },
//           { icon: ShieldCheck, num: 50, suffix: '+', label: 'Institutions' },
//           { icon: Lock, num: 100, suffix: '%', label: 'Security' },
//         ].map((s, i) => (
//           <div key={i} className="p-10 rounded-3xl bg-white/5 border border-cyan-500/30">
//             <s.icon className="w-14 h-14 mx-auto text-cyan-400 mb-4" />
//             <div className="text-6xl font-black text-cyan-400">
//               <CountUp end={s.num} suffix={s.suffix} />
//             </div>
//             <p className="mt-4 font-semibold">{s.label}</p>
//           </div>
//         ))}
//       </section>

//       {/* CTA */}
//       <section className="container mx-auto px-6 py-32 text-center">
//         <div className="p-24 rounded-3xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white">
//           <h2 className="text-5xl font-black mb-10">Start Using FaceGuard AI Today</h2>
//           <button
//             onClick={() => navigate('/login')}
//             className="px-14 py-6 bg-white text-cyan-600 font-bold rounded-xl"
//           >
//             Get Started Free
//           </button>
//         </div>
//       </section>



//       <section className="container mx-auto px-6 py-32">
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.7 }}
//           viewport={{ once: true }}
//           className={`relative p-20 rounded-3xl border backdrop-blur-xl ${darkMode
//             ? 'bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border-cyan-500/30'
//             : 'bg-gradient-to-br from-cyan-100 to-blue-100 border-cyan-300'
//             }`}
//         >
//           <span className="absolute top-8 right-8 px-6 py-3 rounded-full bg-yellow-400 text-black font-bold">
//             COMING SOON 🚀
//           </span>

//           <h3 className="text-5xl font-black mb-8">QR Code Attendance</h3>
//           <p className="text-xl max-w-3xl mb-14 opacity-80">
//             Scan a secure QR code for instant attendance.
//             Combined with FaceGuard AI for dual verification.
//           </p>

//           <div className="grid md:grid-cols-3 gap-8">
//             {[
//               { icon: <ScanLine size={28} />, text: 'Instant Scan' },
//               { icon: <ShieldCheck size={28} />, text: 'Secure Tokens' },
//               { icon: <Smartphone size={28} />, text: 'Mobile Friendly' },
//             ].map((item, i) => (
//               <div
//                 key={i}
//                 className={`flex items-center gap-4 p-6 rounded-2xl border ${darkMode ? 'bg-white/5 border-cyan-500/30' : 'bg-white border-cyan-300'
//                   }`}
//               >
//                 <div className="text-cyan-400">{item.icon}</div>
//                 <span className="text-lg font-semibold">{item.text}</span>
//               </div>
//             ))}
//           </div>
//         </motion.div>
//       </section>

//       {/* FOOTER */}
//       <footer className="py-16 border-t border-cyan-500/20 text-center opacity-70">
//         © 2026 FaceGuard AI — Final Year Project
//         <br />
//         Department of Computer Science | University Approved
//       </footer>
//     </div>
//   )
// }

// export default LandingPage



// import React, { useRef, useEffect, useState, useCallback } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useTheme } from '../context/ThemeContext'

// import {
//   motion,
//   useScroll,
//   useTransform,
//   useSpring,
//   useInView,
//   useMotionValue,
//   animate,
//   AnimatePresence,
// } from 'framer-motion'

// import {
//   Brain,
//   ShieldOff,
//   BarChart3,
//   Bell,
//   Lock,
//   Menu,
//   X,
//   Award,
//   TrendingUp,
//   ShieldCheck,
//   ScanLine,
//   Smartphone,
// } from 'lucide-react'

// import Particles from '@tsparticles/react'
// import { loadSlim } from '@tsparticles/slim'

// import hero1 from '../assets/hero.png'
// import hero2 from '../assets/hero2.png'
// import hero3 from '../assets/hero3.png'

// const heroImages = [hero1, hero2, hero3]

// /* ================= COUNT UP ================= */
// const CountUp = ({ end, suffix = '' }) => {
//   const ref = useRef(null)
//   const inView = useInView(ref, { once: true })
//   const count = useMotionValue(0)
//   const rounded = useTransform(count, (v) => Math.round(v))

//   useEffect(() => {
//     if (inView) {
//       animate(count, end, { duration: 2.5, ease: 'easeOut' })
//     }
//   }, [inView, end])

//   return (
//     <motion.span ref={ref}>
//       <motion.span>{rounded}</motion.span>
//       {suffix}
//     </motion.span>
//   )
// }
// /* =========================================== */

// export default function LandingPage() {
//   const navigate = useNavigate()
//   const { darkMode, toggleDarkMode } = useTheme()

//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
//   const [currentImageIndex, setCurrentImageIndex] = useState(0)
//   const [isHovered, setIsHovered] = useState(false)

//   const mouseX = useMotionValue(0)
//   const mouseY = useMotionValue(0)

//   const handleMouseMove = useCallback((e) => {
//     const rect = e.currentTarget.getBoundingClientRect()
//     mouseX.set((e.clientX - rect.left - rect.width / 2) / 30)
//     mouseY.set((e.clientY - rect.top - rect.height / 2) / 30)
//   }, [])

//   useEffect(() => {
//     if (isHovered) return
//     const interval = setInterval(() => {
//       setCurrentImageIndex((p) => (p + 1) % heroImages.length)
//     }, 4000)
//     return () => clearInterval(interval)
//   }, [isHovered])

//   const particlesInit = useCallback(async (engine) => {
//     await loadSlim(engine)
//   }, [])

//   const particlesOptions = {
//     background: { color: { value: 'transparent' } },
//     fpsLimit: 120,
//     interactivity: {
//       events: { onHover: { enable: true, mode: 'repulse' }, resize: true },
//       modes: { repulse: { distance: 100, duration: 0.4 } },
//     },
//     particles: {
//       color: { value: darkMode ? '#06b6d4' : '#0891b2' },
//       links: {
//         enable: true,
//         distance: 150,
//         color: darkMode ? '#06b6d4' : '#0891b2',
//         opacity: 0.3,
//       },
//       move: { enable: true, speed: 2 },
//       number: { value: 80, density: { enable: true, area: 800 } },
//       opacity: { value: 0.5 },
//       size: { value: { min: 1, max: 4 } },
//     },
//     detectRetina: true,
//   }

//   const { scrollYProgress } = useScroll()
//   const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

//   const features = [
//     { icon: Brain, title: 'Face Recognition', desc: 'AI powered real-time recognition system' },
//     { icon: ShieldOff, title: 'Anti Proxy', desc: 'Detects fake & proxy attendance' },
//     { icon: BarChart3, title: 'Smart Reports', desc: 'Daily, monthly & subject analytics' },
//     { icon: Bell, title: 'Auto Alerts', desc: 'Attendance threshold notifications' },
//   ]

//   return (
//     <div
//       onMouseMove={handleMouseMove}
//       className={`relative min-h-screen overflow-hidden ${darkMode
//         ? 'bg-gradient-to-br from-[#000811] via-[#001122] to-[#001833] text-white'
//         : 'bg-gradient-to-br from-gray-50 via-blue-50 to-cyan-50 text-gray-900'
//         }`}
//     >
//       <Particles init={particlesInit} options={particlesOptions} className="absolute inset-0 -z-10" />

//       <motion.div
//         className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 z-50 origin-left"
//         style={{ scaleX }}
//       />

//       {/* NAVBAR */}
//       <nav className="sticky top-0 z-50 backdrop-blur-xl bg-black/70 border-b border-cyan-500/20">
//         <div className="container mx-auto px-6 py-4 flex justify-between items-center">
//           <div className="flex items-center gap-4">
//             <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600">
//               <Lock className="text-white" />
//             </div>
//             <span className="text-2xl font-extrabold">FaceGuard AI</span>
//           </div>

//           <div className="flex items-center gap-4">
//             <button onClick={toggleDarkMode} className="px-3 py-2 rounded-lg bg-white/10">
//               ☀︎ ☾

//             </button>
//             <button
//               onClick={() => navigate('/login')}
//               className="hidden md:block px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-bold text-white"
//             >
//               Get Started
//             </button>
//             <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden">
//               {mobileMenuOpen ? <X /> : <Menu />}
//             </button>
//           </div>
//         </div>
//       </nav>

//       {/* HERO */}
//       <section className="container mx-auto px-6 py-32 grid lg:grid-cols-2 gap-20 items-center">
//         <div>
//           <span className="inline-block mb-6 px-5 py-2 rounded-full bg-cyan-500/20 text-cyan-400 font-semibold">
//             AI Powered Attendance System
//           </span>
//           <h1 className="text-6xl lg:text-7xl font-black mb-8 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
//             Smarter Attendance With Face & AI
//           </h1>
//           <p className="text-xl opacity-80 mb-10 max-w-xl">
//             Secure, fast and intelligent attendance management system for universities and institutions.
//           </p>
//           <button
//             onClick={() => navigate('/login')}
//             className="px-10 py-5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold"
//           >
//             Start Free (University Edition)
//           </button>
//         </div>

//         <motion.div
//           onMouseEnter={() => setIsHovered(true)}
//           onMouseLeave={() => setIsHovered(false)}
//           style={{
//             rotateX: useTransform(mouseY, [-150, 150], [20, -20]),
//             rotateY: useTransform(mouseX, [-150, 150], [-20, 20]),
//           }}
//           className="rounded-3xl overflow-hidden shadow-2xl"
//         >
//           <AnimatePresence mode="wait">
//             <motion.img
//               key={currentImageIndex}
//               src={heroImages[currentImageIndex]}
//               className="w-full object-cover"
//               initial={{ opacity: 0, scale: 1.1 }}
//               animate={{ opacity: 1, scale: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 1 }}
//             />
//           </AnimatePresence>
//         </motion.div>
//       </section>

//       {/* FEATURES */}
//       <section className="container mx-auto px-6 py-32">
//         <h2 className="text-5xl font-extrabold text-center mb-20">Powerful Features</h2>
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
//           {features.map((f, i) => (
//             <div
//               key={i}
//               className="p-10 rounded-3xl border border-cyan-500/30 bg-white/5 backdrop-blur-xl hover:scale-105 transition"
//             >
//               <f.icon className="w-14 h-14 text-cyan-400 mb-6" />
//               <h3 className="text-2xl font-bold mb-3">{f.title}</h3>
//               <p className="opacity-80">{f.desc}</p>
//               <span className="block mt-4 text-sm text-cyan-400 font-semibold">
//                 AI Verified ✓
//               </span>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* STATS */}
//       <section className="container mx-auto px-6 py-32 grid md:grid-cols-4 gap-10 text-center">
//         {[
//           { icon: Award, num: 99, suffix: '%', label: 'Accuracy' },
//           { icon: TrendingUp, num: 90, suffix: '%', label: 'Time Saved' },
//           { icon: ShieldCheck, num: 50, suffix: '+', label: 'Institutions' },
//           { icon: Lock, num: 100, suffix: '%', label: 'Security' },
//         ].map((s, i) => (
//           <div key={i} className="p-10 rounded-3xl bg-white/5 border border-cyan-500/30">
//             <s.icon className="w-14 h-14 mx-auto text-cyan-400 mb-4" />
//             <div className="text-6xl font-black text-cyan-400">
//               <CountUp end={s.num} suffix={s.suffix} />
//             </div>
//             <p className="mt-4 font-semibold">{s.label}</p>
//           </div>
//         ))}
//       </section>

//       {/* QR CODE */}
//       <section className="container mx-auto px-6 py-32">
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.7 }}
//           viewport={{ once: true }}
//           className={`relative p-20 rounded-3xl border backdrop-blur-xl ${darkMode
//             ? 'bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border-cyan-500/30'
//             : 'bg-gradient-to-br from-cyan-100 to-blue-100 border-cyan-300'
//             }`}
//         >
//           <span className="absolute top-8 right-8 px-6 py-3 rounded-full bg-yellow-400 text-black font-bold">
//             COMING SOON 🚀
//           </span>

//           <h3 className="text-5xl font-black mb-8">QR Code Attendance</h3>
//           <p className="text-xl max-w-3xl mb-14 opacity-80">
//             Scan a secure QR code for instant attendance.
//             Combined with FaceGuard AI for dual verification.
//           </p>

//           <div className="grid md:grid-cols-3 gap-8">
//             {[
//               { icon: ScanLine, text: 'Instant Scan' },
//               { icon: ShieldCheck, text: 'Secure Tokens' },
//               { icon: Smartphone, text: 'Mobile Friendly' },
//             ].map((item, i) => (
//               <div
//                 key={i}
//                 className={`flex items-center gap-4 p-6 rounded-2xl border ${darkMode ? 'bg-white/5 border-cyan-500/30' : 'bg-white border-cyan-300'
//                   }`}
//               >
//                 <item.icon className="w-7 h-7 text-cyan-400" />
//                 <span className="text-lg font-semibold">{item.text}</span>
//               </div>
//             ))}
//           </div>
//         </motion.div>
//       </section>

//       {/* FOOTER */}
//       <footer className="py-16 border-t border-cyan-500/20 text-center opacity-70">
//         © 2026 FaceGuard AI — Final Year Project
//         <br />
//         Department of Computer Science | University Approved
//       </footer>
//     </div>
//   )
// }






// import React, { useRef, useEffect, useState, useCallback } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useTheme } from '../context/ThemeContext'

// import {
//   motion,
//   useScroll,
//   useTransform,
//   useSpring,
//   useInView,
//   useMotionValue,
//   animate,
//   AnimatePresence,
// } from 'framer-motion'

// import {
//   Brain,
//   ShieldOff,
//   BarChart3,
//   Bell,
//   Lock,
//   Menu,
//   X,
//   Award,
//   TrendingUp,
//   ShieldCheck,
//   ScanLine,
//   Smartphone,
// } from 'lucide-react'

// import Particles from '@tsparticles/react'
// import { loadSlim } from '@tsparticles/slim'

// import hero1 from '../assets/hero.png'
// import hero2 from '../assets/hero2.png'
// import hero3 from '../assets/hero3.png'

// const heroImages = [hero1, hero2, hero3]

// /* ================= COUNT UP ================= */
// const CountUp = ({ end, suffix = '' }) => {
//   const ref = useRef(null)
//   const inView = useInView(ref, { once: true })
//   const count = useMotionValue(0)
//   const rounded = useTransform(count, (v) => Math.round(v))

//   useEffect(() => {
//     if (inView) {
//       animate(count, end, { duration: 2.5, ease: 'easeOut' })
//     }
//   }, [inView, end])

//   return (
//     <motion.span ref={ref}>
//       <motion.span>{rounded}</motion.span>
//       {suffix}
//     </motion.span>
//   )
// }
// /* =========================================== */

// export default function LandingPage() {
//   const navigate = useNavigate()
//   const { darkMode, toggleDarkMode } = useTheme()

//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
//   const [currentImageIndex, setCurrentImageIndex] = useState(0)
//   const [isHovered, setIsHovered] = useState(false)

//   const mouseX = useMotionValue(0)
//   const mouseY = useMotionValue(0)

//   const handleMouseMove = useCallback((e) => {
//     const rect = e.currentTarget.getBoundingClientRect()
//     mouseX.set((e.clientX - rect.left - rect.width / 2) / 30)
//     mouseY.set((e.clientY - rect.top - rect.height / 2) / 30)
//   }, [])

//   useEffect(() => {
//     if (isHovered) return
//     const interval = setInterval(() => {
//       setCurrentImageIndex((p) => (p + 1) % heroImages.length)
//     }, 4000)
//     return () => clearInterval(interval)
//   }, [isHovered])

//   const particlesInit = useCallback(async (engine) => {
//     await loadSlim(engine)
//   }, [])

//   const particlesOptions = {
//     background: { color: { value: 'transparent' } },
//     fpsLimit: 120,
//     interactivity: {
//       events: { onHover: { enable: true, mode: 'repulse' }, resize: true },
//       modes: { repulse: { distance: 100, duration: 0.4 } },
//     },
//     particles: {
//       color: { value: darkMode ? '#06b6d4' : '#0891b2' },
//       links: {
//         enable: true,
//         distance: 150,
//         color: darkMode ? '#06b6d4' : '#0891b2',
//         opacity: 0.3,
//       },
//       move: { enable: true, speed: 2 },
//       number: { value: 80, density: { enable: true, area: 800 } },
//       opacity: { value: 0.5 },
//       size: { value: { min: 1, max: 4 } },
//     },
//     detectRetina: true,
//   }

//   const { scrollYProgress } = useScroll()
//   const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

//   const features = [
//     { icon: Brain, title: 'Face Recognition', desc: 'AI powered real-time recognition system' },
//     { icon: ShieldOff, title: 'Anti Proxy', desc: 'Detects fake & proxy attendance' },
//     { icon: BarChart3, title: 'Smart Reports', desc: 'Daily, monthly & subject analytics' },
//     { icon: Bell, title: 'Auto Alerts', desc: 'Attendance threshold notifications' },
//   ]

//   return (
//     <div
//       onMouseMove={handleMouseMove}
//       className={`relative min-h-screen overflow-hidden ${darkMode
//         ? 'bg-gradient-to-br from-[#000811] via-[#001122] to-[#001833] text-white'
//         : 'bg-gradient-to-br from-gray-50 via-blue-50 to-cyan-50 text-gray-900'
//         }`}
//     >
//       <Particles init={particlesInit} options={particlesOptions} className="absolute inset-0 -z-10" />

//       <motion.div
//         className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 z-50 origin-left"
//         style={{ scaleX }}
//       />

//       {/* NAVBAR (Updated as requested) */}
//       <nav className="sticky top-0 z-50 backdrop-blur-xl bg-black/70 border-b border-cyan-500/20">
//         <div className="container mx-auto px-6 py-4 flex justify-between items-center">

//           {/* LOGO */}
//           <div className="flex items-center gap-4">
//             <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600">
//               <Lock className="text-white" />
//             </div>
//             <span className="text-2xl font-extrabold">FaceGuard AI</span>
//           </div>

//           {/* ACTIONS */}
//           <div className="flex items-center gap-4">

//             {/* 🌙☀️ DARK MODE TOGGLE (COLORFUL + ROTATE) */}
//             <button
//               onClick={toggleDarkMode}
//               className="
//                 px-3 py-2 rounded-lg 
//                 bg-white/10 
//                 text-2xl 
//                 transition-all duration-500 
//                 hover:rotate-180 
//                 hover:scale-110
//               "
//               title="Toggle Theme"
//             >
//               {darkMode ? '☀️' : '🌙'}
//             </button>

//             {/* GET STARTED */}
//             <button
//               onClick={() => navigate('/login')}
//               className="hidden md:block px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-bold text-white"
//             >
//               Get Started
//             </button>

//             {/* MOBILE MENU */}
//             <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden">
//               {mobileMenuOpen ? <X /> : <Menu />}
//             </button>
//           </div>
//         </div>
//       </nav>

//       {/* HERO */}
//       <section className="container mx-auto px-6 py-32 grid lg:grid-cols-2 gap-20 items-center">
//         <div>
//           <span className="inline-block mb-6 px-5 py-2 rounded-full bg-cyan-500/20 text-cyan-400 font-semibold">
//             AI Powered Attendance System
//           </span>
//           <h1 className="text-6xl lg:text-7xl font-black mb-8 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
//             Smarter Attendance With Face & AI
//           </h1>
//           <p className="text-xl opacity-80 mb-10 max-w-xl">
//             Secure, fast and intelligent attendance management system for universities and institutions.
//           </p>
//           <button
//             onClick={() => navigate('/login')}
//             className="px-10 py-5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold"
//           >
//             Start Free (University Edition)
//           </button>
//         </div>

//         <motion.div
//           onMouseEnter={() => setIsHovered(true)}
//           onMouseLeave={() => setIsHovered(false)}
//           style={{
//             rotateX: useTransform(mouseY, [-150, 150], [20, -20]),
//             rotateY: useTransform(mouseX, [-150, 150], [-20, 20]),
//           }}
//           className="rounded-3xl overflow-hidden shadow-2xl"
//         >
//           <AnimatePresence mode="wait">
//             <motion.img
//               key={currentImageIndex}
//               src={heroImages[currentImageIndex]}
//               className="w-full object-cover"
//               initial={{ opacity: 0, scale: 1.1 }}
//               animate={{ opacity: 1, scale: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 1 }}
//             />
//           </AnimatePresence>
//         </motion.div>
//       </section>

//       {/* FEATURES */}
//       <section className="container mx-auto px-6 py-32">
//         <h2 className="text-5xl font-extrabold text-center mb-20">Powerful Features</h2>
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
//           {features.map((f, i) => (
//             <div
//               key={i}
//               className="p-10 rounded-3xl border border-cyan-500/30 bg-white/5 backdrop-blur-xl hover:scale-105 transition"
//             >
//               <f.icon className="w-14 h-14 text-cyan-400 mb-6" />
//               <h3 className="text-2xl font-bold mb-3">{f.title}</h3>
//               <p className="opacity-80">{f.desc}</p>
//               <span className="block mt-4 text-sm text-cyan-400 font-semibold">
//                 AI Verified ✓
//               </span>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* STATS */}
//       <section className="container mx-auto px-6 py-32 grid md:grid-cols-4 gap-10 text-center">
//         {[
//           { icon: Award, num: 99, suffix: '%', label: 'Accuracy' },
//           { icon: TrendingUp, num: 90, suffix: '%', label: 'Time Saved' },
//           { icon: ShieldCheck, num: 50, suffix: '+', label: 'Institutions' },
//           { icon: Lock, num: 100, suffix: '%', label: 'Security' },
//         ].map((s, i) => (
//           <div key={i} className="p-10 rounded-3xl bg-white/5 border border-cyan-500/30">
//             <s.icon className="w-14 h-14 mx-auto text-cyan-400 mb-4" />
//             <div className="text-6xl font-black text-cyan-400">
//               <CountUp end={s.num} suffix={s.suffix} />
//             </div>
//             <p className="mt-4 font-semibold">{s.label}</p>
//           </div>
//         ))}
//       </section>

//       {/* QR CODE */}
//       <section className="container mx-auto px-6 py-32">
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.7 }}
//           viewport={{ once: true }}
//           className={`relative p-20 rounded-3xl border backdrop-blur-xl ${darkMode
//             ? 'bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border-cyan-500/30'
//             : 'bg-gradient-to-br from-cyan-100 to-blue-100 border-cyan-300'
//             }`}
//         >
//           <span className="absolute top-8 right-8 px-6 py-3 rounded-full bg-yellow-400 text-black font-bold">
//             COMING SOON 🚀
//           </span>

//           <h3 className="text-5xl font-black mb-8">QR Code Attendance</h3>
//           <p className="text-xl max-w-3xl mb-14 opacity-80">
//             Scan a secure QR code for instant attendance.
//             Combined with FaceGuard AI for dual verification.
//           </p>

//           <div className="grid md:grid-cols-3 gap-8">
//             {[
//               { icon: ScanLine, text: 'Instant Scan' },
//               { icon: ShieldCheck, text: 'Secure Tokens' },
//               { icon: Smartphone, text: 'Mobile Friendly' },
//             ].map((item, i) => (
//               <div
//                 key={i}
//                 className={`flex items-center gap-4 p-6 rounded-2xl border ${darkMode ? 'bg-white/5 border-cyan-500/30' : 'bg-white border-cyan-300'
//                   }`}
//               >
//                 <item.icon className="w-7 h-7 text-cyan-400" />
//                 <span className="text-lg font-semibold">{item.text}</span>
//               </div>
//             ))}
//           </div>
//         </motion.div>
//       </section>

//       {/* FOOTER */}
//       <footer className="py-16 border-t border-cyan-500/20 text-center opacity-70">
//         © 2026 FaceGuard AI — Final Year Project
//         <br />
//         Department of Computer Science | University Approved
//       </footer>
//     </div>
//   )
// }















// import React, { useRef, useEffect, useState, useCallback } from 'react'
// import { motion, useScroll, useTransform, useSpring, useInView, useMotionValue, animate, AnimatePresence } from 'framer-motion'
// import { Brain, ShieldOff, BarChart3, Bell, Lock, Menu, X, Award, TrendingUp, ShieldCheck, ScanLine, Smartphone, Zap, Users, Clock, ArrowRight, ChevronDown, CheckCircle2, Star } from 'lucide-react'

// const CountUp = ({ end, suffix = '' }) => {
//   const ref = useRef(null)
//   const inView = useInView(ref, { once: true })
//   const count = useMotionValue(0)
//   const rounded = useTransform(count, (v) => Math.round(v))

//   useEffect(() => {
//     if (inView) {
//       animate(count, end, { duration: 2.5, ease: 'easeOut' })
//     }
//   }, [inView, end])

//   return (
//     <motion.span ref={ref}>
//       <motion.span>{rounded}</motion.span>
//       {suffix}
//     </motion.span>
//   )
// }

// export default function LandingPage() {
//   const [darkMode, setDarkMode] = useState(true)
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
//   const [currentImageIndex, setCurrentImageIndex] = useState(0)
//   const [isHovered, setIsHovered] = useState(false)

//   const mouseX = useMotionValue(0)
//   const mouseY = useMotionValue(0)

//   const handleMouseMove = useCallback((e) => {
//     const rect = e.currentTarget.getBoundingClientRect()
//     mouseX.set((e.clientX - rect.left - rect.width / 2) / 30)
//     mouseY.set((e.clientY - rect.top - rect.height / 2) / 30)
//   }, [])

//   const { scrollYProgress } = useScroll()
//   const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

//   const heroImages = [
//     'https://images.unsplash.com/photo-1560732488-6b0df240254a?w=800',
//     'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800',
//     'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800'
//   ]

//   useEffect(() => {
//     if (isHovered) return
//     const interval = setInterval(() => {
//       setCurrentImageIndex((p) => (p + 1) % heroImages.length)
//     }, 4000)
//     return () => clearInterval(interval)
//   }, [isHovered])

//   const features = [
//     { icon: Brain, title: 'AI Face Recognition', desc: 'Advanced neural networks for 99.9% accuracy in real-time identification', gradient: 'from-purple-500 to-pink-500' },
//     { icon: ShieldOff, title: 'Anti-Proxy Shield', desc: 'Multi-layer verification prevents fake attendance and photo spoofing', gradient: 'from-cyan-500 to-blue-500' },
//     { icon: BarChart3, title: 'Analytics Dashboard', desc: 'Comprehensive insights with predictive attendance patterns', gradient: 'from-green-500 to-emerald-500' },
//     { icon: Bell, title: 'Smart Notifications', desc: 'Instant alerts for attendance thresholds and anomalies', gradient: 'from-orange-500 to-red-500' },
//   ]

//   const benefits = [
//     { icon: Zap, title: '10x Faster', desc: 'Mark attendance in seconds, not minutes' },
//     { icon: Users, title: 'Scalable', desc: 'Handle 1000+ students simultaneously' },
//     { icon: Clock, title: '24/7 Access', desc: 'Cloud-based system available anytime' },
//     { icon: Lock, title: 'Secure', desc: 'Bank-level encryption and data protection' }
//   ]

//   return (
//     <div
//       onMouseMove={handleMouseMove}
//       className={`relative min-h-screen overflow-hidden transition-colors duration-700 ${darkMode
//         ? 'bg-[#0a0e27] text-white'
//         : 'bg-gray-50 text-gray-900'
//         }`}
//     >
//       {/* Animated Background */}
//       <div className="fixed inset-0 -z-10 overflow-hidden">
//         <motion.div
//           className="absolute inset-0 opacity-30"
//           animate={{
//             background: darkMode
//               ? [
//                 'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)',
//                 'radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.3) 0%, transparent 50%)',
//                 'radial-gradient(circle at 40% 20%, rgba(6, 182, 212, 0.3) 0%, transparent 50%)',
//               ]
//               : [
//                 'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
//                 'radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)',
//                 'radial-gradient(circle at 40% 20%, rgba(6, 182, 212, 0.1) 0%, transparent 50%)',
//               ]
//           }}
//           transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
//         />

//         {/* Grid Pattern */}
//         <div
//           className="absolute inset-0 opacity-20"
//           style={{
//             backgroundImage: darkMode
//               ? 'linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)'
//               : 'linear-gradient(rgba(59, 130, 246, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.05) 1px, transparent 1px)',
//             backgroundSize: '50px 50px'
//           }}
//         />
//       </div>

//       {/* Progress Bar */}
//       <motion.div
//         className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 z-50 origin-left"
//         style={{ scaleX }}
//       />

//       {/* NAVBAR - Premium Glass Effect */}
//       <motion.nav
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         className={`sticky top-0 z-40 backdrop-blur-2xl transition-all duration-300 ${darkMode
//           ? 'bg-black/40 border-b border-white/10'
//           : 'bg-white/40 border-b border-gray-200/50'
//           }`}
//       >
//         <div className="container mx-auto px-6 py-4">
//           <div className="flex justify-between items-center">
//             {/* Logo */}
//             <motion.div
//               className="flex items-center gap-3"
//               whileHover={{ scale: 1.05 }}
//             >
//               <motion.div
//                 className="relative p-2.5 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/50"
//                 whileHover={{ rotate: 360 }}
//                 transition={{ duration: 0.7 }}
//               >
//                 <Lock className="text-white w-6 h-6" />
//               </motion.div>
//               <div>
//                 <span className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
//                   FaceGuard AI
//                 </span>
//                 <div className="text-xs text-cyan-500 font-semibold">Smart Attendance</div>
//               </div>
//             </motion.div>

//             {/* Desktop Nav */}
//             <div className="hidden md:flex items-center gap-8">
//               {['Features', 'How it Works', 'Pricing', 'Contact'].map((item) => (
//                 <motion.a
//                   key={item}
//                   href={`#${item.toLowerCase()}`}
//                   className={`font-semibold transition-colors ${darkMode ? 'hover:text-cyan-400' : 'hover:text-cyan-600'
//                     }`}
//                   whileHover={{ y: -2 }}
//                 >
//                   {item}
//                 </motion.a>
//               ))}
//             </div>

//             {/* Actions */}
//             <div className="flex items-center gap-4">
//               {/* Theme Toggle - Enhanced */}
//               <motion.button
//                 onClick={() => setDarkMode(!darkMode)}
//                 className={`relative p-3 rounded-xl overflow-hidden ${darkMode ? 'bg-white/10' : 'bg-gray-900/10'
//                   }`}
//                 whileHover={{ scale: 1.1 }}
//                 whileTap={{ scale: 0.9 }}
//               >
//                 <motion.div
//                   initial={false}
//                   animate={{ rotate: darkMode ? 0 : 180 }}
//                   transition={{ duration: 0.5 }}
//                   className="text-2xl"
//                 >
//                   {darkMode ? '☀️' : '🌙'}
//                 </motion.div>
//               </motion.button>

//               {/* CTA Button */}
//               <motion.button
//                 className="hidden md:flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-lg shadow-cyan-500/50"
//                 whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(6, 182, 212, 0.4)' }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 Get Started
//                 <ArrowRight className="w-4 h-4" />
//               </motion.button>

//               {/* Mobile Menu */}
//               <button
//                 onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//                 className="md:hidden p-2"
//               >
//                 {mobileMenuOpen ? <X /> : <Menu />}
//               </button>
//             </div>
//           </div>
//         </div>
//       </motion.nav>

//       {/* HERO SECTION - Advanced */}
//       <section className="relative container mx-auto px-6 pt-20 pb-32">
//         <div className="grid lg:grid-cols-2 gap-16 items-center">
//           {/* Left Content */}
//           <motion.div
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             {/* Badge */}
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30"
//             >
//               <Star className="w-4 h-4 text-cyan-400" />
//               <span className="text-sm font-semibold text-cyan-400">
//                 #1 AI-Powered Attendance System
//               </span>
//             </motion.div>

//             {/* Main Heading */}
//             <h1 className="text-5xl lg:text-7xl font-black mb-6 leading-tight">
//               <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
//                 Revolutionize
//               </span>
//               <br />
//               Attendance with
//               <br />
//               <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
//                 Face AI
//               </span>
//             </h1>

//             {/* Subheading */}
//             <p className={`text-xl mb-8 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//               Transform traditional attendance into an intelligent,
//               <span className="font-bold text-cyan-400"> secure </span>
//               and
//               <span className="font-bold text-purple-400"> lightning-fast </span>
//               experience powered by cutting-edge AI.
//             </p>

//             {/* Feature Pills */}
//             <div className="flex flex-wrap gap-3 mb-10">
//               {['99.9% Accurate', 'Real-time Processing', 'Anti-Spoofing'].map((tag) => (
//                 <span
//                   key={tag}
//                   className={`px-4 py-2 rounded-lg text-sm font-semibold ${darkMode
//                     ? 'bg-white/5 border border-white/10'
//                     : 'bg-gray-100 border border-gray-200'
//                     }`}
//                 >
//                   <CheckCircle2 className="w-4 h-4 inline mr-1 text-green-500" />
//                   {tag}
//                 </span>
//               ))}
//             </div>

//             {/* CTA Buttons */}
//             <div className="flex flex-wrap gap-4">
//               <motion.button
//                 className="group px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-2xl shadow-cyan-500/50 flex items-center gap-2"
//                 whileHover={{ scale: 1.05, boxShadow: '0 25px 50px rgba(6, 182, 212, 0.5)' }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 Start Free Trial
//                 <motion.div
//                   animate={{ x: [0, 5, 0] }}
//                   transition={{ repeat: Infinity, duration: 1.5 }}
//                 >
//                   <ArrowRight className="w-5 h-5" />
//                 </motion.div>
//               </motion.button>

//               <motion.button
//                 className={`px-8 py-4 rounded-xl font-bold border-2 ${darkMode
//                   ? 'border-white/20 hover:bg-white/10'
//                   : 'border-gray-300 hover:bg-gray-100'
//                   }`}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 Watch Demo
//               </motion.button>
//             </div>

//             {/* Scroll Indicator */}
//             <motion.div
//               className="mt-16 flex items-center gap-2 text-sm opacity-60"
//               animate={{ y: [0, 10, 0] }}
//               transition={{ repeat: Infinity, duration: 2 }}
//             >
//               <ChevronDown className="w-5 h-5" />
//               Scroll to explore features
//             </motion.div>
//           </motion.div>

//           {/* Right - Hero Image with 3D Effect */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.8 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             onMouseEnter={() => setIsHovered(true)}
//             onMouseLeave={() => setIsHovered(false)}
//             className="relative"
//           >
//             <motion.div
//               style={{
//                 rotateX: useTransform(mouseY, [-150, 150], [10, -10]),
//                 rotateY: useTransform(mouseX, [-150, 150], [-10, 10]),
//               }}
//               className="relative rounded-3xl overflow-hidden shadow-2xl"
//             >
//               {/* Glow Effect */}
//               <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 blur-3xl -z-10 scale-110" />

//               <AnimatePresence mode="wait">
//                 <motion.img
//                   key={currentImageIndex}
//                   src={heroImages[currentImageIndex]}
//                   className="w-full h-[500px] object-cover"
//                   initial={{ opacity: 0, scale: 1.1 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   exit={{ opacity: 0 }}
//                   transition={{ duration: 1 }}
//                 />
//               </AnimatePresence>

//               {/* Overlay Badge */}
//               <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-black/50 backdrop-blur-xl text-white font-bold text-sm">
//                 ✨ Live Demo
//               </div>
//             </motion.div>

//             {/* Floating Cards */}
//             <motion.div
//               animate={{ y: [0, -10, 0] }}
//               transition={{ repeat: Infinity, duration: 3 }}
//               className="absolute -bottom-6 -left-6 p-4 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-xl"
//             >
//               <div className="text-3xl font-black">99.9%</div>
//               <div className="text-xs">Accuracy Rate</div>
//             </motion.div>

//             <motion.div
//               animate={{ y: [0, 10, 0] }}
//               transition={{ repeat: Infinity, duration: 2.5 }}
//               className="absolute -top-6 -right-6 p-4 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 text-white shadow-xl"
//             >
//               <div className="text-3xl font-black">0.3s</div>
//               <div className="text-xs">Recognition Time</div>
//             </motion.div>
//           </motion.div>
//         </div>
//       </section>

//       {/* FEATURES SECTION - Card Grid */}
//       <section className="container mx-auto px-6 py-32">
//         <motion.div
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-5xl lg:text-6xl font-black mb-6">
//             Powerful Features
//           </h2>
//           <p className={`text-xl max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//             Built with cutting-edge AI technology to deliver unmatched performance and security
//           </p>
//         </motion.div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//           {features.map((f, i) => (
//             <motion.div
//               key={i}
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.1 }}
//               whileHover={{ y: -10, scale: 1.02 }}
//               className={`group relative p-8 rounded-3xl overflow-hidden ${darkMode
//                 ? 'bg-white/5 border border-white/10'
//                 : 'bg-white border border-gray-200'
//                 } shadow-xl hover:shadow-2xl transition-all duration-300`}
//             >
//               {/* Gradient Overlay */}
//               <div className={`absolute inset-0 bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

//               {/* Icon */}
//               <motion.div
//                 className={`mb-6 p-4 rounded-2xl bg-gradient-to-br ${f.gradient} w-fit`}
//                 whileHover={{ rotate: 360 }}
//                 transition={{ duration: 0.7 }}
//               >
//                 <f.icon className="w-8 h-8 text-white" />
//               </motion.div>

//               {/* Content */}
//               <h3 className="text-2xl font-bold mb-3">{f.title}</h3>
//               <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//                 {f.desc}
//               </p>

//               {/* Badge */}
//               <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-400">
//                 <CheckCircle2 className="w-4 h-4" />
//                 AI Verified
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* STATS SECTION */}
//       <section className="container mx-auto px-6 py-32">
//         <div className="grid md:grid-cols-4 gap-8">
//           {[
//             { icon: Award, num: 99, suffix: '%', label: 'Recognition Accuracy', color: 'from-yellow-500 to-orange-500' },
//             { icon: TrendingUp, num: 90, suffix: '%', label: 'Time Efficiency', color: 'from-green-500 to-emerald-500' },
//             { icon: ShieldCheck, num: 50, suffix: '+', label: 'Institutions Trust Us', color: 'from-blue-500 to-cyan-500' },
//             { icon: Lock, num: 100, suffix: '%', label: 'Data Security', color: 'from-purple-500 to-pink-500' },
//           ].map((s, i) => (
//             <motion.div
//               key={i}
//               initial={{ opacity: 0, scale: 0.5 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.1 }}
//               className={`relative p-10 rounded-3xl overflow-hidden ${darkMode ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200'
//                 } shadow-xl text-center`}
//             >
//               <div className={`absolute inset-0 bg-gradient-to-br ${s.color} opacity-10`} />

//               <s.icon className={`w-12 h-12 mx-auto mb-4 bg-gradient-to-br ${s.color} bg-clip-text text-transparent`} />

//               <div className={`text-6xl font-black mb-2 bg-gradient-to-br ${s.color} bg-clip-text text-transparent`}>
//                 <CountUp end={s.num} suffix={s.suffix} />
//               </div>

//               <p className={`font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//                 {s.label}
//               </p>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* BENEFITS SECTION */}
//       <section className="container mx-auto px-6 py-32">
//         <div className="grid md:grid-cols-2 gap-16 items-center">
//           <motion.div
//             initial={{ opacity: 0, x: -50 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//           >
//             <h2 className="text-5xl font-black mb-6">
//               Why Choose FaceGuard AI?
//             </h2>
//             <p className={`text-lg mb-10 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//               Experience the future of attendance management with our AI-powered solution
//             </p>

//             <div className="space-y-6">
//               {benefits.map((b, i) => (
//                 <motion.div
//                   key={i}
//                   initial={{ opacity: 0, x: -30 }}
//                   whileInView={{ opacity: 1, x: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: i * 0.1 }}
//                   className={`flex items-start gap-4 p-6 rounded-2xl ${darkMode ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200'
//                     }`}
//                 >
//                   <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600">
//                     <b.icon className="w-6 h-6 text-white" />
//                   </div>
//                   <div>
//                     <h4 className="text-xl font-bold mb-2">{b.title}</h4>
//                     <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{b.desc}</p>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, x: 50 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             className={`p-12 rounded-3xl ${darkMode
//               ? 'bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border border-cyan-500/30'
//               : 'bg-gradient-to-br from-cyan-50 to-blue-50 border border-cyan-200'
//               }`}
//           >
//             <div className="space-y-8">
//               <div>
//                 <div className="text-sm font-semibold text-cyan-400 mb-2">COMING SOON</div>
//                 <h3 className="text-4xl font-black mb-4">QR Code Integration</h3>
//                 <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//                   Dual verification system combining Face AI with secure QR codes for maximum reliability
//                 </p>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 {[
//                   { icon: ScanLine, text: 'Instant Scan' },
//                   { icon: ShieldCheck, text: 'Encrypted' },
//                   { icon: Smartphone, text: 'Mobile Ready' },
//                   { icon: Zap, text: 'Lightning Fast' }
//                 ].map((item, i) => (
//                   <div
//                     key={i}
//                     className={`p-4 rounded-xl ${darkMode ? 'bg-white/10' : 'bg-white/80'
//                       } text-center`}
//                   >
//                     <item.icon className="w-8 h-8 mx-auto mb-2 text-cyan-400" />
//                     <div className="text-sm font-semibold">{item.text}</div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* CTA SECTION */}
//       <section className="container mx-auto px-6 py-32">
//         <motion.div
//           initial={{ opacity: 0, scale: 0.9 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           viewport={{ once: true }}
//           className="relative p-16 rounded-3xl overflow-hidden bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-center"
//         >
//           <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20" />

//           <div className="relative z-10">
//             <h2 className="text-5xl font-black mb-6">
//               Ready to Transform Your Institution?
//             </h2>
//             <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
//               Join 50+ universities already using FaceGuard AI. Start your free trial today.
//             </p>

//             <motion.button
//               className="px-10 py-5 rounded-xl bg-white text-blue-600 font-bold text-lg shadow-2xl"
//               whileHover={{ scale: 1.05, boxShadow: '0 25px 50px rgba(255, 255, 255, 0.3)' }}
//               whileTap={{ scale: 0.95 }}
//             >
//               Get Started Free →
//             </motion.button>
//           </div>
//         </motion.div>
//       </section>

//       {/* FOOTER */}
//       <footer className={`py-16 border-t ${darkMode ? 'border-white/10' : 'border-gray-200'} text-center`}>
//         <div className="container mx-auto px-6">
//           <div className="flex items-center justify-center gap-3 mb-4">
//             <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600">
//               <Lock className="w-6 h-6 text-white" />
//             </div>
//             <span className="text-2xl font-black">FaceGuard AI</span>
//           </div>

//           <p className={`mb-8 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//             © 2026 FaceGuard AI — Final Year Project
//             <br />
//             Department of Computer Science | University Approved
//           </p>

//           <div className="flex justify-center gap-6 text-sm">
//             <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
//             <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
//             <a href="#" className="hover:text-cyan-400 transition-colors">Contact Us</a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   )
// }






// import React, { useRef, useEffect, useState, useCallback } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useTheme } from '../context/ThemeContext'

// import {
//   motion,
//   useScroll,
//   useTransform,
//   useSpring,
//   useInView,
//   useMotionValue,
//   animate,
//   AnimatePresence,
// } from 'framer-motion'

// import {
//   Brain,
//   ShieldOff,
//   BarChart3,
//   Bell,
//   Lock,
//   Menu,
//   X,
//   Award,
//   TrendingUp,
//   ShieldCheck,
//   ScanLine,
//   Smartphone,
//   Zap,
//   Users,
//   Clock,
//   ArrowRight,
//   ChevronDown,
//   CheckCircle2,
//   Star,
//   Sparkles,
//   Rocket,
//   PlayCircle,
//   Activity,
//   Camera,
//   Database,
// } from 'lucide-react'

// import Particles from '@tsparticles/react'
// import { loadSlim } from '@tsparticles/slim'
// import confetti from 'canvas-confetti'

// import hero1 from '../assets/hero.png'
// import hero2 from '../assets/hero2.png'
// import hero3 from '../assets/hero3.png'

// const heroImages = [hero1, hero2, hero3]

// /* ================= ADVANCED COUNT UP ================= */
// const CountUp = ({ end, suffix = '', duration = 2.5 }) => {
//   const ref = useRef(null)
//   const inView = useInView(ref, { once: true, margin: "-100px" })
//   const count = useMotionValue(0)
//   const rounded = useTransform(count, (v) => Math.floor(v))
//   const [hasAnimated, setHasAnimated] = useState(false)

//   useEffect(() => {
//     if (inView && !hasAnimated) {
//       setHasAnimated(true)
//       animate(count, end, {
//         duration: duration,
//         ease: "easeOut",
//         onUpdate: (latest) => {
//           if (latest === end && end > 50) {
//             confetti({
//               particleCount: 20,
//               spread: 70,
//               origin: { y: 0.6 }
//             })
//           }
//         }
//       })
//     }
//   }, [inView, end, count, duration, hasAnimated])

//   return (
//     <motion.span ref={ref} className="inline-block">
//       <motion.span className="inline-block min-w-[60px] text-center">
//         {rounded}
//       </motion.span>
//       {suffix}
//     </motion.span>
//   )
// }
// /* =========================================== */

// /* ================= TYPING EFFECT ================= */
// const Typewriter = ({ text, speed = 50, delay = 0 }) => {
//   const [displayText, setDisplayText] = useState('')
//   const [currentIndex, setCurrentIndex] = useState(0)
//   const [isComplete, setIsComplete] = useState(false)

//   useEffect(() => {
//     if (currentIndex < text.length) {
//       const timeout = setTimeout(() => {
//         setDisplayText(prev => prev + text[currentIndex])
//         setCurrentIndex(prev => prev + 1)
//       }, speed)
//       return () => clearTimeout(timeout)
//     } else {
//       setIsComplete(true)
//     }
//   }, [currentIndex, text, speed])

//   return (
//     <span className="inline-block">
//       {displayText}
//       {!isComplete && (
//         <motion.span
//           animate={{ opacity: [1, 0, 1] }}
//           transition={{ duration: 0.8, repeat: Infinity }}
//           className="ml-1"
//         >
//           |
//         </motion.span>
//       )}
//     </span>
//   )
// }
// /* =========================================== */

// export default function LandingPage() {
//   const navigate = useNavigate()
//   const { darkMode, toggleDarkMode } = useTheme()

//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
//   const [currentImageIndex, setCurrentImageIndex] = useState(0)
//   const [isHovered, setIsHovered] = useState(false)
//   const [scrollProgress, setScrollProgress] = useState(0)
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

//   const mouseX = useMotionValue(0)
//   const mouseY = useMotionValue(0)
//   const containerRef = useRef(null)

//   const handleMouseMove = useCallback((e) => {
//     const rect = e.currentTarget.getBoundingClientRect()
//     const x = (e.clientX - rect.left) / rect.width
//     const y = (e.clientY - rect.top) / rect.height

//     mouseX.set((e.clientX - rect.left - rect.width / 2) / 20)
//     mouseY.set((e.clientY - rect.top - rect.height / 2) / 20)

//     setMousePosition({ x, y })
//   }, [])

//   useEffect(() => {
//     const handleScroll = () => {
//       const totalScroll = document.documentElement.scrollHeight - window.innerHeight
//       const currentScroll = window.scrollY
//       setScrollProgress(currentScroll / totalScroll)
//     }

//     window.addEventListener('scroll', handleScroll)
//     return () => window.removeEventListener('scroll', handleScroll)
//   }, [])

//   useEffect(() => {
//     if (isHovered) return
//     const interval = setInterval(() => {
//       setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
//     }, 3500)
//     return () => clearInterval(interval)
//   }, [isHovered])

//   const particlesInit = useCallback(async (engine) => {
//     await loadSlim(engine)
//   }, [])

//   const particlesOptions = {
//     background: { color: { value: 'transparent' } },
//     fpsLimit: 144,
//     interactivity: {
//       events: {
//         onHover: {
//           enable: true,
//           mode: 'trail',
//         },
//         onClick: {
//           enable: true,
//           mode: 'push',
//         },
//         resize: true,
//       },
//       modes: {
//         trail: {
//           delay: 0.1,
//           quantity: 3,
//         },
//         push: {
//           quantity: 4,
//         },
//         repulse: {
//           distance: 200,
//           duration: 0.4,
//         },
//       },
//     },
//     particles: {
//       color: {
//         value: darkMode ? ['#06b6d4', '#8b5cf6', '#10b981'] : ['#0891b2', '#7c3aed', '#059669']
//       },
//       links: {
//         color: darkMode ? '#ffffff' : '#000000',
//         distance: 150,
//         enable: true,
//         opacity: 0.1,
//         width: 1,
//       },
//       collisions: {
//         enable: true,
//       },
//       move: {
//         direction: 'none',
//         enable: true,
//         outModes: {
//           default: 'bounce',
//         },
//         random: true,
//         speed: 1.5,
//         straight: false,
//         attract: {
//           enable: true,
//           rotateX: 600,
//           rotateY: 1200
//         }
//       },
//       number: {
//         value: 120,
//         density: {
//           enable: true,
//           area: 800,
//         },
//       },
//       opacity: {
//         value: 0.3,
//         animation: {
//           enable: true,
//           speed: 1,
//           minimumValue: 0.1,
//         },
//       },
//       shape: {
//         type: ['circle', 'triangle', 'polygon'],
//       },
//       size: {
//         value: { min: 1, max: 5 },
//         animation: {
//           enable: true,
//           speed: 3,
//           minimumValue: 0.1,
//         },
//       },
//     },
//     detectRetina: true,
//   }

//   const { scrollYProgress } = useScroll()
//   const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

//   const features = [
//     {
//       icon: Brain,
//       title: 'Neural Face Recognition',
//       desc: 'Deep learning algorithms with 99.9% accuracy in real-time identification',
//       gradient: 'from-purple-500 to-pink-500',
//       stats: ['99.9% Accuracy', '0.3s Recognition', 'Real-time']
//     },
//     {
//       icon: ShieldOff,
//       title: 'Anti-Spoofing Shield',
//       desc: 'Multi-layer biometric verification prevents proxy and fake attendance',
//       gradient: 'from-cyan-500 to-blue-500',
//       stats: ['3D Liveness', 'Anti-Proxy', 'Fake Detection']
//     },
//     {
//       icon: BarChart3,
//       title: 'Predictive Analytics',
//       desc: 'AI-driven insights with predictive attendance patterns and trends',
//       gradient: 'from-green-500 to-emerald-500',
//       stats: ['Live Dashboard', 'Predictive AI', 'Smart Reports']
//     },
//     {
//       icon: Bell,
//       title: 'Intelligent Alerts',
//       desc: 'Smart notifications for attendance thresholds and anomalies detection',
//       gradient: 'from-orange-500 to-red-500',
//       stats: ['Real-time Alerts', 'Custom Rules', 'Auto Actions']
//     },
//   ]

//   const steps = [
//     { icon: Camera, title: 'Capture', desc: 'Camera captures face in real-time' },
//     { icon: Brain, title: 'Process', desc: 'AI processes facial features' },
//     { icon: CheckCircle2, title: 'Verify', desc: 'System verifies and marks attendance' },
//     { icon: Database, title: 'Store', desc: 'Data securely stored in cloud' },
//   ]

//   return (
//     <div
//       ref={containerRef}
//       onMouseMove={handleMouseMove}
//       className={`relative min-h-screen overflow-hidden ${darkMode
//         ? 'bg-gradient-to-br from-gray-900 via-[#0a0e27] to-[#1a1f4d] text-white'
//         : 'bg-gradient-to-br from-gray-50 via-blue-50/50 to-cyan-50/50 text-gray-900'
//         } transition-colors duration-1000`}
//     >
//       <Particles
//         init={particlesInit}
//         options={particlesOptions}
//         className="absolute inset-0 -z-10"
//       />

//       <motion.div
//         className="fixed inset-0 pointer-events-none -z-10 opacity-30"
//         animate={{
//           background: [
//             `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(6, 182, 212, 0.3) 0%, transparent 50%)`,
//             `radial-gradient(circle at ${(1 - mousePosition.x) * 100}% ${(1 - mousePosition.y) * 100}%, rgba(139, 92, 246, 0.3) 0%, transparent 50%)`
//           ]
//         }}
//         transition={{ duration: 0.5 }}
//       />

//       <motion.div
//         className="fixed top-0 left-0 right-0 h-2 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 z-50 origin-left"
//         style={{ scaleX }}
//       />

//       <motion.div
//         animate={{
//           x: [0, 100, 0],
//           y: [0, -50, 0],
//         }}
//         transition={{
//           duration: 20,
//           repeat: Infinity,
//           ease: "linear"
//         }}
//         className="absolute top-1/4 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"
//       />
//       <motion.div
//         animate={{
//           x: [0, -100, 0],
//           y: [0, 50, 0],
//         }}
//         transition={{
//           duration: 25,
//           repeat: Infinity,
//           ease: "linear"
//         }}
//         className="absolute bottom-1/4 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
//       />

//       <motion.nav
//         initial={{ y: -100, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 0.8, type: "spring" }}
//         className={`sticky top-0 z-50 backdrop-blur-2xl ${darkMode
//           ? 'bg-black/40 border-b border-white/10 shadow-2xl shadow-cyan-500/10'
//           : 'bg-white/80 border-b border-gray-200/50 shadow-2xl shadow-gray-200/50'
//           }`}
//       >
//         <div className="container mx-auto px-6 py-4">
//           <div className="flex justify-between items-center">
//             <motion.div
//               className="flex items-center gap-4 cursor-pointer group"
//               whileHover={{ scale: 1.05 }}
//               onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
//             >
//               <motion.div
//                 className="relative p-3 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 shadow-2xl shadow-cyan-500/50 group-hover:shadow-cyan-500/100 transition-shadow"
//                 whileHover={{ rotate: 360 }}
//                 transition={{ duration: 0.7 }}
//               >
//                 <Lock className="text-white w-7 h-7" />
//                 <motion.div
//                   animate={{ rotate: 360 }}
//                   transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
//                   className="absolute -inset-1 rounded-2xl border-2 border-cyan-500/50"
//                 />
//               </motion.div>
//               <div>
//                 <span className="text-3xl font-black bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
//                   FaceGuard AI
//                 </span>
//                 <motion.div
//                   className="text-xs font-semibold text-cyan-500 flex items-center gap-1"
//                   animate={{ x: [0, 5, 0] }}
//                   transition={{ duration: 2, repeat: Infinity }}
//                 >
//                   <Sparkles className="w-3 h-3" />
//                   Smart Attendance System
//                 </motion.div>
//               </div>
//             </motion.div>

//             <div className="hidden lg:flex items-center gap-8">
//               {['Features', 'How It Works', 'Pricing', 'Contact'].map((item) => (
//                 <motion.a
//                   key={item}
//                   href={`#${item.toLowerCase()}`}
//                   className={`font-semibold text-sm uppercase tracking-wider relative group ${darkMode ? 'text-gray-300' : 'text-gray-700'
//                     }`}
//                   whileHover={{ y: -2 }}
//                 >
//                   {item}
//                   <motion.span
//                     className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 group-hover:w-full transition-all duration-300"
//                   />
//                 </motion.a>
//               ))}
//             </div>

//             <div className="flex items-center gap-4">
//               <motion.button
//                 onClick={toggleDarkMode}
//                 className={`relative p-3 rounded-xl overflow-hidden group ${darkMode
//                   ? 'bg-gradient-to-br from-gray-800 to-gray-900'
//                   : 'bg-gradient-to-br from-gray-100 to-gray-200'
//                   } shadow-xl`}
//                 whileHover={{ scale: 1.1 }}
//                 whileTap={{ scale: 0.9 }}
//               >
//                 <motion.div
//                   className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity"
//                 />
//                 <motion.div
//                   animate={{ rotate: darkMode ? 360 : 0 }}
//                   transition={{ duration: 0.5 }}
//                   className="text-2xl relative z-10"
//                 >
//                   {darkMode ? '☀️' : '🌙'}
//                 </motion.div>
//               </motion.button>

//               <motion.button
//                 onClick={() => navigate('/login')}
//                 className="hidden md:flex items-center gap-3 px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-bold shadow-2xl shadow-cyan-500/50 hover:shadow-cyan-500/100 transition-all group"
//                 whileHover={{
//                   scale: 1.05,
//                   boxShadow: '0 25px 50px rgba(6, 182, 212, 0.5)',
//                   y: -2
//                 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <span>Get Started</span>
//                 <motion.div
//                   animate={{ x: [0, 5, 0] }}
//                   transition={{ repeat: Infinity, duration: 1.5 }}
//                 >
//                   <ArrowRight className="w-5 h-5" />
//                 </motion.div>
//                 <motion.div
//                   className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity -z-10"
//                 />
//               </motion.button>

//               <button
//                 onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//                 className="lg:hidden p-3 rounded-xl bg-white/10"
//               >
//                 <AnimatePresence mode="wait">
//                   {mobileMenuOpen ? (
//                     <motion.div
//                       key="close"
//                       initial={{ rotate: -90, opacity: 0 }}
//                       animate={{ rotate: 0, opacity: 1 }}
//                       exit={{ rotate: 90, opacity: 0 }}
//                     >
//                       <X className="w-6 h-6" />
//                     </motion.div>
//                   ) : (
//                     <motion.div
//                       key="menu"
//                       initial={{ rotate: 90, opacity: 0 }}
//                       animate={{ rotate: 0, opacity: 1 }}
//                       exit={{ rotate: -90, opacity: 0 }}
//                     >
//                       <Menu className="w-6 h-6" />
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </button>
//             </div>
//           </div>
//         </div>

//         <AnimatePresence>
//           {mobileMenuOpen && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: 'auto' }}
//               exit={{ opacity: 0, height: 0 }}
//               className={`lg:hidden overflow-hidden ${darkMode ? 'bg-black/90' : 'bg-white/95'
//                 }`}
//             >
//               <div className="container mx-auto px-6 py-6 space-y-4">
//                 {['Features', 'How It Works', 'Pricing', 'Contact'].map((item) => (
//                   <a
//                     key={item}
//                     href={`#${item.toLowerCase()}`}
//                     className={`block py-3 text-lg font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'
//                       }`}
//                     onClick={() => setMobileMenuOpen(false)}
//                   >
//                     {item}
//                   </a>
//                 ))}
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </motion.nav>

//       <section className="relative container mx-auto px-6 pt-24 pb-32 overflow-hidden">
//         <div className="absolute inset-0 overflow-hidden -z-10">
//           <motion.div
//             animate={{
//               scale: [1, 1.2, 1],
//               rotate: [0, 180, 360],
//             }}
//             transition={{
//               duration: 20,
//               repeat: Infinity,
//               ease: "linear"
//             }}
//             className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 rounded-full blur-3xl"
//           />
//         </div>

//         <div className="grid lg:grid-cols-2 gap-16 items-center">
//           <motion.div
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="relative"
//           >
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.4 }}
//               className="inline-flex items-center gap-3 mb-8 px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-white/10 backdrop-blur-xl"
//             >
//               <Sparkles className="w-5 h-5 text-cyan-400" />
//               <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
//                 AI-POWERED ATTENDANCE 2.0
//               </span>
//               <motion.div
//                 animate={{ scale: [1, 1.2, 1] }}
//                 transition={{ duration: 2, repeat: Infinity }}
//                 className="w-2 h-2 bg-green-500 rounded-full"
//               />
//             </motion.div>

//             <h1 className="text-4xl lg:text-6xl xl:text-7xl font-black mb-8 leading-tight">
//               <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
//                 Intelligent
//               </span>
//               <span className="block bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
//                 Attendance
//               </span>
//               <span className="block text-3xl lg:text-4xl mt-4">
//                 Powered by <span className="font-black text-cyan-400">Face AI</span>
//               </span>
//             </h1>

//             <div className="mb-10">
//               <p className="text-xl opacity-90 mb-4">
//                 <Typewriter
//                   text="Revolutionizing university attendance with cutting-edge facial recognition AI"
//                   speed={30}
//                 />
//               </p>
//               <p className="text-lg opacity-80">
//                 99.9% accuracy • Real-time processing • Military-grade security
//               </p>
//             </div>

//             <div className="flex flex-wrap gap-3 mb-10">
//               {['🚀 0.3s Recognition', '🔒 Anti-Spoofing', '📊 Live Analytics', '☁️ Cloud Sync'].map((tag, i) => (
//                 <motion.span
//                   key={tag}
//                   initial={{ opacity: 0, scale: 0.8 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   transition={{ delay: 0.6 + i * 0.1 }}
//                   className={`px-4 py-2 rounded-xl text-sm font-bold ${darkMode
//                     ? 'bg-white/5 border border-white/10 backdrop-blur-xl'
//                     : 'bg-white/80 border border-gray-200 shadow-lg'
//                     }`}
//                 >
//                   {tag}
//                 </motion.span>
//               ))}
//             </div>

//             <div className="flex flex-wrap gap-4">
//               <motion.button
//                 onClick={() => navigate('/login')}
//                 className="group relative px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-bold text-lg shadow-2xl shadow-cyan-500/50"
//                 whileHover={{
//                   scale: 1.05,
//                   boxShadow: '0 30px 60px rgba(6, 182, 212, 0.6)',
//                 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <span className="relative z-10 flex items-center gap-3">
//                   Start Free Trial
//                   <motion.div
//                     animate={{ x: [0, 8, 0] }}
//                     transition={{ repeat: Infinity, duration: 1.5 }}
//                   >
//                     <Rocket className="w-5 h-5" />
//                   </motion.div>
//                 </span>
//                 <motion.div
//                   className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
//                 />
//               </motion.button>

//               <motion.button
//                 onClick={() => {
//                   confetti({
//                     particleCount: 100,
//                     spread: 70,
//                     origin: { y: 0.6 }
//                   })
//                 }}
//                 className={`group px-8 py-4 rounded-2xl font-bold text-lg border-2 flex items-center gap-3 ${darkMode
//                   ? 'border-cyan-500/30 hover:bg-cyan-500/10'
//                   : 'border-cyan-300 hover:bg-cyan-50'
//                   }`}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <PlayCircle className="w-6 h-6 text-cyan-500" />
//                 Watch Demo
//               </motion.button>
//             </div>

//             <motion.div
//               className="mt-16 flex items-center gap-3 text-sm opacity-60"
//               animate={{ y: [0, 10, 0] }}
//               transition={{ repeat: Infinity, duration: 2 }}
//             >
//               <ChevronDown className="w-5 h-5" />
//               <span>Scroll to explore features</span>
//             </motion.div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, scale: 0.8, rotateY: 180 }}
//             animate={{ opacity: 1, scale: 1, rotateY: 0 }}
//             transition={{ duration: 1, delay: 0.5 }}
//             className="relative"
//             onMouseEnter={() => setIsHovered(true)}
//             onMouseLeave={() => setIsHovered(false)}
//           >
//             <div className="absolute -inset-8 bg-gradient-to-tr from-cyan-500/20 via-purple-500/20 to-pink-500/20 blur-3xl rounded-3xl" />

//             <motion.div
//               style={{
//                 rotateX: useTransform(mouseY, [-100, 100], [10, -10]),
//                 rotateY: useTransform(mouseX, [-100, 100], [-10, 10]),
//               }}
//               className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 backdrop-blur-xl"
//             >
//               <AnimatePresence mode="wait">
//                 <motion.img
//                   key={currentImageIndex}
//                   src={heroImages[currentImageIndex]}
//                   className="w-full h-[450px] object-cover"
//                   initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
//                   animate={{
//                     opacity: 1,
//                     scale: 1,
//                     filter: 'blur(0px)',
//                   }}
//                   exit={{ opacity: 0, scale: 0.9 }}
//                   transition={{ duration: 0.8 }}
//                 />
//               </AnimatePresence>

//               <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-sm shadow-xl flex items-center gap-2">
//                 <Activity className="w-4 h-4" />
//                 LIVE AI PROCESSING
//               </div>

//               <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10">
//                 <div className="grid grid-cols-3 gap-4">
//                   <div className="text-center">
//                     <div className="text-xl font-black text-green-400">99.9%</div>
//                     <div className="text-xs opacity-80">Accuracy</div>
//                   </div>
//                   <div className="text-center">
//                     <div className="text-xl font-black text-cyan-400">0.3s</div>
//                     <div className="text-xs opacity-80">Speed</div>
//                   </div>
//                   <div className="text-center">
//                     <div className="text-xl font-black text-purple-400">100%</div>
//                     <div className="text-xs opacity-80">Secure</div>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>

//             <motion.div
//               animate={{
//                 y: [0, -15, 0],
//                 rotate: [0, 360]
//               }}
//               transition={{
//                 y: { duration: 3, repeat: Infinity },
//                 rotate: { duration: 20, repeat: Infinity, ease: "linear" }
//               }}
//               className="absolute -top-6 -left-6 p-4 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-2xl"
//             >
//               <Brain className="w-6 h-6" />
//             </motion.div>

//             <motion.div
//               animate={{
//                 y: [0, 15, 0],
//                 rotate: [0, -360]
//               }}
//               transition={{
//                 y: { duration: 4, repeat: Infinity },
//                 rotate: { duration: 25, repeat: Infinity, ease: "linear" }
//               }}
//               className="absolute -bottom-6 -right-6 p-4 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 text-white shadow-2xl"
//             >
//               <ShieldCheck className="w-6 h-6" />
//             </motion.div>
//           </motion.div>
//         </div>
//       </section>

//       <section id="features" className="container mx-auto px-6 py-24 relative">
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: "-100px" }}
//           className="text-center mb-16"
//         >
//           <div className="inline-block mb-6 px-6 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30">
//             <span className="text-cyan-400 font-bold">POWERFUL FEATURES</span>
//           </div>
//           <h2 className="text-4xl lg:text-5xl font-black mb-6">
//             Next-Gen <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">AI Capabilities</span>
//           </h2>
//           <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//             Built with cutting-edge artificial intelligence to deliver unprecedented accuracy and efficiency
//           </p>
//         </motion.div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {features.map((f, i) => (
//             <motion.div
//               key={i}
//               initial={{ opacity: 0, y: 50, scale: 0.9 }}
//               whileInView={{ opacity: 1, y: 0, scale: 1 }}
//               viewport={{ once: true, margin: "-50px" }}
//               transition={{ delay: i * 0.1, type: "spring" }}
//               whileHover={{
//                 y: -15,
//                 scale: 1.02,
//                 boxShadow: darkMode
//                   ? '0 30px 60px rgba(6, 182, 212, 0.2)'
//                   : '0 30px 60px rgba(6, 182, 212, 0.1)'
//               }}
//               className={`group relative p-6 rounded-2xl overflow-hidden ${darkMode
//                 ? 'bg-gradient-to-b from-white/5 to-transparent border border-white/10'
//                 : 'bg-white border border-gray-200'
//                 } shadow-xl hover:shadow-2xl transition-all duration-500`}
//             >
//               <div className={`absolute inset-0 bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

//               <motion.div
//                 className={`relative mb-6 p-4 rounded-xl bg-gradient-to-br ${f.gradient} w-fit group-hover:scale-110 transition-transform duration-500`}
//                 whileHover={{ rotate: 360 }}
//                 transition={{ duration: 0.7 }}
//               >
//                 <f.icon className="w-8 h-8 text-white" />
//                 <div className="absolute -inset-1 rounded-xl border-2 border-white/30 animate-ping" />
//               </motion.div>

//               <h3 className="text-xl font-bold mb-3">{f.title}</h3>
//               <p className={`text-sm leading-relaxed mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//                 {f.desc}
//               </p>

//               <div className="flex flex-wrap gap-2 mb-4">
//                 {f.stats.map((stat, idx) => (
//                   <span
//                     key={idx}
//                     className={`px-2 py-1 rounded-full text-xs font-bold ${darkMode
//                       ? 'bg-white/5 border border-white/10'
//                       : 'bg-gray-100'
//                       }`}
//                   >
//                     {stat}
//                   </span>
//                 ))}
//               </div>

//               <div className="flex items-center gap-2 text-sm font-semibold text-cyan-400">
//                 <ArrowRight className="w-3 h-3" />
//                 <span>Learn more</span>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       <section className="container mx-auto px-6 py-24">
//         <motion.div
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-4xl font-black mb-6">
//             How It <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Works</span>
//           </h2>
//           <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//             Simple 4-step process to revolutionize your attendance system
//           </p>
//         </motion.div>

//         <div className="relative">
//           <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 -translate-y-1/2" />

//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {steps.map((step, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ opacity: 0, y: 50 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.2 }}
//                 className="relative text-center"
//               >
//                 <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-black mx-auto mb-4 ${darkMode
//                   ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white'
//                   : 'bg-gradient-to-br from-cyan-400 to-blue-500 text-white'
//                   } shadow-lg`}>
//                   {i + 1}
//                 </div>

//                 <div className={`p-6 rounded-2xl ${darkMode
//                   ? 'bg-white/5 border border-white/10'
//                   : 'bg-white border border-gray-200'
//                   } shadow-lg`}>
//                   <step.icon className="w-10 h-10 mx-auto mb-4 text-cyan-400" />
//                   <h3 className="text-lg font-bold mb-3">{step.title}</h3>
//                   <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//                     {step.desc}
//                   </p>
//                 </div>

//                 {i < steps.length - 1 && (
//                   <div className="lg:hidden flex justify-center mt-4">
//                     <ArrowRight className="w-5 h-5 text-cyan-400" />
//                   </div>
//                 )}
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="container mx-auto px-6 py-24">
//         <motion.div
//           initial={{ opacity: 0, scale: 0.9 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           viewport={{ once: true }}
//           className="relative p-12 rounded-3xl overflow-hidden bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white text-center"
//         >
//           <motion.div
//             className="absolute inset-0"
//             animate={{
//               background: [
//                 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
//                 'radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)',
//                 'radial-gradient(circle at 40% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)',
//               ]
//             }}
//             transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
//           />

//           <div className="relative z-10">
//             <h2 className="text-3xl lg:text-4xl font-black mb-6">
//               Ready to Get Started?
//             </h2>

//             <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
//               Join universities already using FaceGuard AI. Start your free trial today.
//             </p>

//             <div className="flex flex-wrap gap-4 justify-center">
//               <motion.button
//                 onClick={() => navigate('/login')}
//                 className="px-8 py-4 rounded-xl bg-white text-blue-600 font-bold text-lg shadow-xl"
//                 whileHover={{
//                   scale: 1.05,
//                   boxShadow: '0 20px 40px rgba(255, 255, 255, 0.3)'
//                 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 Start Free Trial →
//               </motion.button>

//               <motion.button
//                 onClick={() => window.open('#demo', '_blank')}
//                 className="px-8 py-4 rounded-xl border-2 border-white/30 text-white font-bold text-lg hover:bg-white/10 transition-colors"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 Schedule Demo
//               </motion.button>
//             </div>

//             <p className="mt-6 text-sm opacity-80">
//               No credit card required • 14-day free trial
//             </p>
//           </div>
//         </motion.div>
//       </section>

//       <footer className={`py-12 ${darkMode ? 'bg-black/40' : 'bg-gray-100'} border-t ${darkMode ? 'border-white/10' : 'border-gray-200'}`}>
//         <div className="container mx-auto px-6">
//           <div className="text-center">
//             <div className="flex items-center justify-center gap-3 mb-6">
//               <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600">
//                 <Lock className="text-white w-5 h-5" />
//               </div>
//               <span className="text-2xl font-black">FaceGuard AI</span>
//             </div>

//             <p className={`mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//               © 2026 FaceGuard AI — Final Year Project
//               <br />
//               Department of Computer Science | University Approved
//             </p>

//             <div className="flex justify-center gap-6 text-sm">
//               <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
//               <a href="#" className="hover:text-cyan-400 transition-colors">Terms</a>
//               <a href="#" className="hover:text-cyan-400 transition-colors">Contact</a>
//             </div>
//           </div>
//         </div>
//       </footer>

//       <motion.button
//         onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
//         className={`fixed bottom-6 right-6 p-3 rounded-full shadow-xl ${darkMode
//           ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white'
//           : 'bg-white text-gray-900'
//           }`}
//         whileHover={{ scale: 1.1 }}
//         whileTap={{ scale: 0.9 }}
//       >
//         <ArrowRight className="w-5 h-5 rotate-90" />
//       </motion.button>
//     </div>
//   )
// }










// import React, { useRef, useEffect, useState, useCallback } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useTheme } from '../context/ThemeContext'

// import {
//   motion,
//   useScroll,
//   useTransform,
//   useSpring,
//   useInView,
//   useMotionValue,
//   animate,
//   AnimatePresence,
// } from 'framer-motion'

// import {
//   Brain,
//   ShieldOff,
//   BarChart3,
//   Bell,
//   Lock,
//   Menu,
//   X,
//   Award,
//   TrendingUp,
//   ShieldCheck,
//   ScanLine,
//   Smartphone,
//   Zap,
//   Users,
//   Clock,
//   ArrowRight,
//   ChevronDown,
//   CheckCircle2,
//   Star,
//   Sparkles,
//   Rocket,
//   PlayCircle,
//   Activity,
//   Camera,
//   Database,
// } from 'lucide-react'

// import Particles from '@tsparticles/react'
// import { loadSlim } from '@tsparticles/slim'
// import confetti from 'canvas-confetti'

// import hero1 from '../assets/hero.png'
// import hero2 from '../assets/hero2.png'
// import hero3 from '../assets/hero3.png'

// const heroImages = [hero1, hero2, hero3]

// /* ================= ADVANCED COUNT UP ================= */
// const CountUp = ({ end, suffix = '', duration = 2.5 }) => {
//   const ref = useRef(null)
//   const inView = useInView(ref, { once: true, margin: "-100px" })
//   const count = useMotionValue(0)
//   const rounded = useTransform(count, (v) => Math.floor(v))
//   const [hasAnimated, setHasAnimated] = useState(false)

//   useEffect(() => {
//     if (inView && !hasAnimated) {
//       setHasAnimated(true)
//       animate(count, end, {
//         duration: duration,
//         ease: "easeOut",
//         onUpdate: (latest) => {
//           if (latest === end && end > 50) {
//             confetti({
//               particleCount: 20,
//               spread: 70,
//               origin: { y: 0.6 }
//             })
//           }
//         }
//       })
//     }
//   }, [inView, end, count, duration, hasAnimated])

//   return (
//     <motion.span ref={ref} className="inline-block">
//       <motion.span className="inline-block min-w-[60px] text-center">
//         {rounded}
//       </motion.span>
//       {suffix}
//     </motion.span>
//   )
// }
// /* =========================================== */

// /* ================= TYPING EFFECT ================= */
// const Typewriter = ({ text, speed = 50, delay = 0 }) => {
//   const [displayText, setDisplayText] = useState('')
//   const [currentIndex, setCurrentIndex] = useState(0)
//   const [isComplete, setIsComplete] = useState(false)

//   useEffect(() => {
//     if (currentIndex < text.length) {
//       const timeout = setTimeout(() => {
//         setDisplayText(prev => prev + text[currentIndex])
//         setCurrentIndex(prev => prev + 1)
//       }, speed)
//       return () => clearTimeout(timeout)
//     } else {
//       setIsComplete(true)
//     }
//   }, [currentIndex, text, speed])

//   return (
//     <span className="inline-block">
//       {displayText}
//       {!isComplete && (
//         <motion.span
//           animate={{ opacity: [1, 0, 1] }}
//           transition={{ duration: 0.8, repeat: Infinity }}
//           className="ml-1"
//         >
//           |
//         </motion.span>
//       )}
//     </span>
//   )
// }
// /* =========================================== */

// export default function LandingPage() {
//   const navigate = useNavigate()
//   const { darkMode, toggleDarkMode } = useTheme()

//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
//   const [currentImageIndex, setCurrentImageIndex] = useState(0)
//   const [isHovered, setIsHovered] = useState(false)
//   const [scrollProgress, setScrollProgress] = useState(0)
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

//   const mouseX = useMotionValue(0)
//   const mouseY = useMotionValue(0)
//   const containerRef = useRef(null)

//   const handleMouseMove = useCallback((e) => {
//     const rect = e.currentTarget.getBoundingClientRect()
//     const x = (e.clientX - rect.left) / rect.width
//     const y = (e.clientY - rect.top) / rect.height

//     mouseX.set((e.clientX - rect.left - rect.width / 2) / 20)
//     mouseY.set((e.clientY - rect.top - rect.height / 2) / 20)

//     setMousePosition({ x, y })
//   }, [])

//   useEffect(() => {
//     const handleScroll = () => {
//       const totalScroll = document.documentElement.scrollHeight - window.innerHeight
//       const currentScroll = window.scrollY
//       setScrollProgress(currentScroll / totalScroll)
//     }

//     window.addEventListener('scroll', handleScroll)
//     return () => window.removeEventListener('scroll', handleScroll)
//   }, [])

//   useEffect(() => {
//     if (isHovered) return
//     const interval = setInterval(() => {
//       setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
//     }, 3500)
//     return () => clearInterval(interval)
//   }, [isHovered])

//   const particlesInit = useCallback(async (engine) => {
//     await loadSlim(engine)
//   }, [])

//   const particlesOptions = {
//     background: { color: { value: 'transparent' } },
//     fpsLimit: 144,
//     interactivity: {
//       events: {
//         onHover: {
//           enable: true,
//           mode: 'trail',
//         },
//         onClick: {
//           enable: true,
//           mode: 'push',
//         },
//         resize: true,
//       },
//       modes: {
//         trail: {
//           delay: 0.1,
//           quantity: 3,
//         },
//         push: {
//           quantity: 4,
//         },
//         repulse: {
//           distance: 200,
//           duration: 0.4,
//         },
//       },
//     },
//     particles: {
//       color: {
//         value: darkMode ? ['#06b6d4', '#8b5cf6', '#10b981'] : ['#0891b2', '#7c3aed', '#059669']
//       },
//       links: {
//         color: darkMode ? '#ffffff' : '#000000',
//         distance: 150,
//         enable: true,
//         opacity: 0.1,
//         width: 1,
//       },
//       collisions: {
//         enable: true,
//       },
//       move: {
//         direction: 'none',
//         enable: true,
//         outModes: {
//           default: 'bounce',
//         },
//         random: true,
//         speed: 1.5,
//         straight: false,
//         attract: {
//           enable: true,
//           rotateX: 600,
//           rotateY: 1200
//         }
//       },
//       number: {
//         value: 120,
//         density: {
//           enable: true,
//           area: 800,
//         },
//       },
//       opacity: {
//         value: 0.3,
//         animation: {
//           enable: true,
//           speed: 1,
//           minimumValue: 0.1,
//         },
//       },
//       shape: {
//         type: ['circle', 'triangle', 'polygon'],
//       },
//       size: {
//         value: { min: 1, max: 5 },
//         animation: {
//           enable: true,
//           speed: 3,
//           minimumValue: 0.1,
//         },
//       },
//     },
//     detectRetina: true,
//   }

//   const { scrollYProgress } = useScroll()
//   const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

//   const features = [
//     {
//       icon: Brain,
//       title: 'Neural Face Recognition',
//       desc: 'Deep learning algorithms with 99.9% accuracy in real-time identification',
//       gradient: 'from-purple-500 to-pink-500',
//       stats: ['99.9% Accuracy', '0.3s Recognition', 'Real-time']
//     },
//     {
//       icon: ShieldOff,
//       title: 'Anti-Spoofing Shield',
//       desc: 'Multi-layer biometric verification prevents proxy and fake attendance',
//       gradient: 'from-cyan-500 to-blue-500',
//       stats: ['3D Liveness', 'Anti-Proxy', 'Fake Detection']
//     },
//     {
//       icon: BarChart3,
//       title: 'Predictive Analytics',
//       desc: 'AI-driven insights with predictive attendance patterns and trends',
//       gradient: 'from-green-500 to-emerald-500',
//       stats: ['Live Dashboard', 'Predictive AI', 'Smart Reports']
//     },
//     {
//       icon: Bell,
//       title: 'Intelligent Alerts',
//       desc: 'Smart notifications for attendance thresholds and anomalies detection',
//       gradient: 'from-orange-500 to-red-500',
//       stats: ['Real-time Alerts', 'Custom Rules', 'Auto Actions']
//     },
//   ]

//   const steps = [
//     { icon: Camera, title: 'Capture', desc: 'Camera captures face in real-time' },
//     { icon: Brain, title: 'Process', desc: 'AI processes facial features' },
//     { icon: CheckCircle2, title: 'Verify', desc: 'System verifies and marks attendance' },
//     { icon: Database, title: 'Store', desc: 'Data securely stored in cloud' },
//   ]

//   return (
//     <div
//       ref={containerRef}
//       onMouseMove={handleMouseMove}
//       className={`relative min-h-screen overflow-hidden ${darkMode
//         ? 'bg-gradient-to-br from-gray-900 via-[#0a0e27] to-[#1a1f4d] text-white'
//         : 'bg-gradient-to-br from-gray-50 via-blue-50/50 to-cyan-50/50 text-gray-900'
//         } transition-colors duration-1000`}
//     >
//       {/* Advanced Particles Background */}
//       <Particles
//         init={particlesInit}
//         options={particlesOptions}
//         className="absolute inset-0 -z-10"
//       />

//       {/* Dynamic Gradient Overlay based on mouse position */}
//       <motion.div
//         className="fixed inset-0 pointer-events-none -z-10 opacity-30"
//         animate={{
//           background: [
//             `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(6, 182, 212, 0.3) 0%, transparent 50%)`,
//             `radial-gradient(circle at ${(1 - mousePosition.x) * 100}% ${(1 - mousePosition.y) * 100}%, rgba(139, 92, 246, 0.3) 0%, transparent 50%)`
//           ]
//         }}
//         transition={{ duration: 0.5 }}
//       />

//       {/* Scroll Progress Bar */}
//       <motion.div
//         className="fixed top-0 left-0 right-0 h-2 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 z-50 origin-left"
//         style={{ scaleX }}
//       />

//       {/* Floating Elements */}
//       <motion.div
//         animate={{
//           x: [0, 100, 0],
//           y: [0, -50, 0],
//         }}
//         transition={{
//           duration: 20,
//           repeat: Infinity,
//           ease: "linear"
//         }}
//         className="absolute top-1/4 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"
//       />
//       <motion.div
//         animate={{
//           x: [0, -100, 0],
//           y: [0, 50, 0],
//         }}
//         transition={{
//           duration: 25,
//           repeat: Infinity,
//           ease: "linear"
//         }}
//         className="absolute bottom-1/4 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
//       />

//       {/* 🚀 NAVBAR */}
//       <motion.nav
//         initial={{ y: -100, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 0.8, type: "spring" }}
//         className={`sticky top-0 z-50 backdrop-blur-2xl ${darkMode
//           ? 'bg-black/40 border-b border-white/10 shadow-2xl shadow-cyan-500/10'
//           : 'bg-white/80 border-b border-gray-200/50 shadow-2xl shadow-gray-200/50'
//           }`}
//       >
//         <div className="container mx-auto px-6 py-4">
//           <div className="flex justify-between items-center">
//             {/* Logo */}
//             <motion.div
//               className="flex items-center gap-4 cursor-pointer group"
//               whileHover={{ scale: 1.05 }}
//               onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
//             >
//               <motion.div
//                 className="relative p-3 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 shadow-2xl shadow-cyan-500/50 group-hover:shadow-cyan-500/100 transition-shadow"
//                 whileHover={{ rotate: 360 }}
//                 transition={{ duration: 0.7 }}
//               >
//                 <Lock className="text-white w-7 h-7" />
//                 <motion.div
//                   animate={{ rotate: 360 }}
//                   transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
//                   className="absolute -inset-1 rounded-2xl border-2 border-cyan-500/50"
//                 />
//               </motion.div>
//               <div>
//                 <span className="text-3xl font-black bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
//                   FaceGuard AI
//                 </span>
//                 <motion.div
//                   className="text-xs font-semibold text-cyan-500 flex items-center gap-1"
//                   animate={{ x: [0, 5, 0] }}
//                   transition={{ duration: 2, repeat: Infinity }}
//                 >
//                   <Sparkles className="w-3 h-3" />
//                   Smart Attendance System
//                 </motion.div>
//               </div>
//             </motion.div>

//             {/* Desktop Navigation */}
//             <div className="hidden lg:flex items-center gap-8">
//               {['Features', 'How It Works', 'Pricing', 'Contact'].map((item) => (
//                 <motion.a
//                   key={item}
//                   href={`#${item.toLowerCase()}`}
//                   className={`font-semibold text-sm uppercase tracking-wider relative group ${darkMode ? 'text-gray-300' : 'text-gray-700'
//                     }`}
//                   whileHover={{ y: -2 }}
//                 >
//                   {item}
//                   <motion.span
//                     className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 group-hover:w-full transition-all duration-300"
//                   />
//                 </motion.a>
//               ))}
//             </div>

//             {/* Action Buttons */}
//             <div className="flex items-center gap-4">
//               {/* Theme Toggle */}
//               <motion.button
//                 onClick={toggleDarkMode}
//                 className={`relative p-3 rounded-xl overflow-hidden group ${darkMode
//                   ? 'bg-gradient-to-br from-gray-800 to-gray-900'
//                   : 'bg-gradient-to-br from-gray-100 to-gray-200'
//                   } shadow-xl`}
//                 whileHover={{ scale: 1.1 }}
//                 whileTap={{ scale: 0.9 }}
//               >
//                 <motion.div
//                   className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity"
//                 />
//                 <motion.div
//                   animate={{ rotate: darkMode ? 360 : 0 }}
//                   transition={{ duration: 0.5 }}
//                   className="text-2xl relative z-10"
//                 >
//                   {darkMode ? '☀️' : '🌙'}
//                 </motion.div>
//               </motion.button>

//               {/* Main CTA */}
//               <motion.button
//                 onClick={() => navigate('/login')}
//                 className="hidden md:flex items-center gap-3 px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-bold shadow-2xl shadow-cyan-500/50 hover:shadow-cyan-500/100 transition-all group"
//                 whileHover={{
//                   scale: 1.05,
//                   boxShadow: '0 25px 50px rgba(6, 182, 212, 0.5)',
//                   y: -2
//                 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <span>Get Started</span>
//                 <motion.div
//                   animate={{ x: [0, 5, 0] }}
//                   transition={{ repeat: Infinity, duration: 1.5 }}
//                 >
//                   <ArrowRight className="w-5 h-5" />
//                 </motion.div>
//                 <motion.div
//                   className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity -z-10"
//                 />
//               </motion.button>

//               {/* Mobile Menu */}
//               <button
//                 onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//                 className="lg:hidden p-3 rounded-xl bg-white/10"
//               >
//                 <AnimatePresence mode="wait">
//                   {mobileMenuOpen ? (
//                     <motion.div
//                       key="close"
//                       initial={{ rotate: -90, opacity: 0 }}
//                       animate={{ rotate: 0, opacity: 1 }}
//                       exit={{ rotate: 90, opacity: 0 }}
//                     >
//                       <X className="w-6 h-6" />
//                     </motion.div>
//                   ) : (
//                     <motion.div
//                       key="menu"
//                       initial={{ rotate: 90, opacity: 0 }}
//                       animate={{ rotate: 0, opacity: 1 }}
//                       exit={{ rotate: -90, opacity: 0 }}
//                     >
//                       <Menu className="w-6 h-6" />
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         <AnimatePresence>
//           {mobileMenuOpen && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: 'auto' }}
//               exit={{ opacity: 0, height: 0 }}
//               className={`lg:hidden overflow-hidden ${darkMode ? 'bg-black/90' : 'bg-white/95'
//                 }`}
//             >
//               <div className="container mx-auto px-6 py-6 space-y-4">
//                 {['Features', 'How It Works', 'Pricing', 'Contact'].map((item) => (
//                   <a
//                     key={item}
//                     href={`#${item.toLowerCase()}`}
//                     className={`block py-3 text-lg font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'
//                       }`}
//                     onClick={() => setMobileMenuOpen(false)}
//                   >
//                     {item}
//                   </a>
//                 ))}
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </motion.nav>

//       {/* 🚀 HERO SECTION */}
//       <section className="relative container mx-auto px-6 pt-24 pb-32 overflow-hidden">
//         {/* Background Effects */}
//         <div className="absolute inset-0 overflow-hidden -z-10">
//           <motion.div
//             animate={{
//               scale: [1, 1.2, 1],
//               rotate: [0, 180, 360],
//             }}
//             transition={{
//               duration: 20,
//               repeat: Infinity,
//               ease: "linear"
//             }}
//             className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 rounded-full blur-3xl"
//           />
//         </div>

//         <div className="grid lg:grid-cols-2 gap-16 items-center">
//           {/* Left Content */}
//           <motion.div
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="relative"
//           >
//             {/* Premium Badge */}
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.4 }}
//               className="inline-flex items-center gap-3 mb-8 px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-white/10 backdrop-blur-xl"
//             >
//               <Sparkles className="w-5 h-5 text-cyan-400" />
//               <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
//                 AI-POWERED ATTENDANCE 2.0
//               </span>
//               <motion.div
//                 animate={{ scale: [1, 1.2, 1] }}
//                 transition={{ duration: 2, repeat: Infinity }}
//                 className="w-2 h-2 bg-green-500 rounded-full"
//               />
//             </motion.div>

//             {/* Main Heading */}
//             <h1 className="text-4xl lg:text-6xl xl:text-7xl font-black mb-8 leading-tight">
//               <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
//                 Intelligent
//               </span>
//               <span className="block bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
//                 Attendance
//               </span>
//               <span className="block text-3xl lg:text-4xl mt-4">
//                 Powered by <span className="font-black text-cyan-400">Face AI</span>
//               </span>
//             </h1>

//             {/* Animated Subheading */}
//             <div className="mb-10">
//               <p className="text-xl opacity-90 mb-4">
//                 <Typewriter
//                   text="Revolutionizing university attendance with cutting-edge facial recognition AI"
//                   speed={30}
//                 />
//               </p>
//               <p className="text-lg opacity-80">
//                 99.9% accuracy • Real-time processing • Military-grade security
//               </p>
//             </div>

//             {/* Feature Pills */}
//             <div className="flex flex-wrap gap-3 mb-10">
//               {['🚀 0.3s Recognition', '🔒 Anti-Spoofing', '📊 Live Analytics', '☁️ Cloud Sync'].map((tag, i) => (
//                 <motion.span
//                   key={tag}
//                   initial={{ opacity: 0, scale: 0.8 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   transition={{ delay: 0.6 + i * 0.1 }}
//                   className={`px-4 py-2 rounded-xl text-sm font-bold ${darkMode
//                     ? 'bg-white/5 border border-white/10 backdrop-blur-xl'
//                     : 'bg-white/80 border border-gray-200 shadow-lg'
//                     }`}
//                 >
//                   {tag}
//                 </motion.span>
//               ))}
//             </div>

//             {/* CTA Buttons */}
//             <div className="flex flex-wrap gap-4">
//               <motion.button
//                 onClick={() => navigate('/login')}
//                 className="group relative px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-bold text-lg shadow-2xl shadow-cyan-500/50"
//                 whileHover={{
//                   scale: 1.05,
//                   boxShadow: '0 30px 60px rgba(6, 182, 212, 0.6)',
//                 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <span className="relative z-10 flex items-center gap-3">
//                   Start Free Trial
//                   <motion.div
//                     animate={{ x: [0, 8, 0] }}
//                     transition={{ repeat: Infinity, duration: 1.5 }}
//                   >
//                     <Rocket className="w-5 h-5" />
//                   </motion.div>
//                 </span>
//                 <motion.div
//                   className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
//                 />
//               </motion.button>

//               <motion.button
//                 onClick={() => {
//                   confetti({
//                     particleCount: 100,
//                     spread: 70,
//                     origin: { y: 0.6 }
//                   })
//                 }}
//                 className={`group px-8 py-4 rounded-2xl font-bold text-lg border-2 flex items-center gap-3 ${darkMode
//                   ? 'border-cyan-500/30 hover:bg-cyan-500/10'
//                   : 'border-cyan-300 hover:bg-cyan-50'
//                   }`}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <PlayCircle className="w-6 h-6 text-cyan-500" />
//                 Watch Demo
//               </motion.button>
//             </div>

//             {/* Scroll Indicator */}
//             <motion.div
//               className="mt-16 flex items-center gap-3 text-sm opacity-60"
//               animate={{ y: [0, 10, 0] }}
//               transition={{ repeat: Infinity, duration: 2 }}
//             >
//               <ChevronDown className="w-5 h-5" />
//               <span>Scroll to explore features</span>
//             </motion.div>
//           </motion.div>

//           {/* Right - 3D Hero Image */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.8, rotateY: 180 }}
//             animate={{ opacity: 1, scale: 1, rotateY: 0 }}
//             transition={{ duration: 1, delay: 0.5 }}
//             className="relative"
//             onMouseEnter={() => setIsHovered(true)}
//             onMouseLeave={() => setIsHovered(false)}
//           >
//             {/* Glow Effect */}
//             <div className="absolute -inset-8 bg-gradient-to-tr from-cyan-500/20 via-purple-500/20 to-pink-500/20 blur-3xl rounded-3xl" />

//             {/* Main Image Container */}
//             <motion.div
//               style={{
//                 rotateX: useTransform(mouseY, [-100, 100], [10, -10]),
//                 rotateY: useTransform(mouseX, [-100, 100], [-10, 10]),
//               }}
//               className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 backdrop-blur-xl"
//             >
//               <AnimatePresence mode="wait">
//                 <motion.img
//                   key={currentImageIndex}
//                   src={heroImages[currentImageIndex]}
//                   className="w-full h-[450px] object-cover"
//                   initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
//                   animate={{
//                     opacity: 1,
//                     scale: 1,
//                     filter: 'blur(0px)',
//                   }}
//                   exit={{ opacity: 0, scale: 0.9 }}
//                   transition={{ duration: 0.8 }}
//                 />
//               </AnimatePresence>

//               {/* Live Badge */}
//               <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-sm shadow-xl flex items-center gap-2">
//                 <Activity className="w-4 h-4" />
//                 LIVE AI PROCESSING
//               </div>

//               {/* Stats Overlay */}
//               <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10">
//                 <div className="grid grid-cols-3 gap-4">
//                   <div className="text-center">
//                     <div className="text-xl font-black text-green-400">99.9%</div>
//                     <div className="text-xs opacity-80">Accuracy</div>
//                   </div>
//                   <div className="text-center">
//                     <div className="text-xl font-black text-cyan-400">0.3s</div>
//                     <div className="text-xs opacity-80">Speed</div>
//                   </div>
//                   <div className="text-center">
//                     <div className="text-xl font-black text-purple-400">100%</div>
//                     <div className="text-xs opacity-80">Secure</div>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>

//             {/* Floating Elements */}
//             <motion.div
//               animate={{
//                 y: [0, -15, 0],
//                 rotate: [0, 360]
//               }}
//               transition={{
//                 y: { duration: 3, repeat: Infinity },
//                 rotate: { duration: 20, repeat: Infinity, ease: "linear" }
//               }}
//               className="absolute -top-6 -left-6 p-4 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-2xl"
//             >
//               <Brain className="w-6 h-6" />
//             </motion.div>

//             <motion.div
//               animate={{
//                 y: [0, 15, 0],
//                 rotate: [0, -360]
//               }}
//               transition={{
//                 y: { duration: 4, repeat: Infinity },
//                 rotate: { duration: 25, repeat: Infinity, ease: "linear" }
//               }}
//               className="absolute -bottom-6 -right-6 p-4 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 text-white shadow-2xl"
//             >
//               <ShieldCheck className="w-6 h-6" />
//             </motion.div>
//           </motion.div>
//         </div>
//       </section>

//       {/* 🚀 FEATURES SECTION */}
//       <section id="features" className="container mx-auto px-6 py-24 relative">
//         {/* Section Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: "-100px" }}
//           className="text-center mb-16"
//         >
//           <div className="inline-block mb-6 px-6 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30">
//             <span className="text-cyan-400 font-bold">POWERFUL FEATURES</span>
//           </div>
//           <h2 className="text-4xl lg:text-5xl font-black mb-6">
//             Next-Gen <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">AI Capabilities</span>
//           </h2>
//           <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//             Built with cutting-edge artificial intelligence to deliver unprecedented accuracy and efficiency
//           </p>
//         </motion.div>

//         {/* Features Grid */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {features.map((f, i) => (
//             <motion.div
//               key={i}
//               initial={{ opacity: 0, y: 50, scale: 0.9 }}
//               whileInView={{ opacity: 1, y: 0, scale: 1 }}
//               viewport={{ once: true, margin: "-50px" }}
//               transition={{ delay: i * 0.1, type: "spring" }}
//               whileHover={{
//                 y: -15,
//                 scale: 1.02,
//                 boxShadow: darkMode
//                   ? '0 30px 60px rgba(6, 182, 212, 0.2)'
//                   : '0 30px 60px rgba(6, 182, 212, 0.1)'
//               }}
//               className={`group relative p-6 rounded-2xl overflow-hidden ${darkMode
//                 ? 'bg-gradient-to-b from-white/5 to-transparent border border-white/10'
//                 : 'bg-white border border-gray-200'
//                 } shadow-xl hover:shadow-2xl transition-all duration-500`}
//             >
//               {/* Gradient Overlay */}
//               <div className={`absolute inset-0 bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

//               {/* Icon Container */}
//               <motion.div
//                 className={`relative mb-6 p-4 rounded-xl bg-gradient-to-br ${f.gradient} w-fit group-hover:scale-110 transition-transform duration-500`}
//                 whileHover={{ rotate: 360 }}
//                 transition={{ duration: 0.7 }}
//               >
//                 <f.icon className="w-8 h-8 text-white" />
//                 <div className="absolute -inset-1 rounded-xl border-2 border-white/30 animate-ping" />
//               </motion.div>

//               {/* Content */}
//               <h3 className="text-xl font-bold mb-3">{f.title}</h3>
//               <p className={`text-sm leading-relaxed mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//                 {f.desc}
//               </p>

//               {/* Stats */}
//               <div className="flex flex-wrap gap-2 mb-4">
//                 {f.stats.map((stat, idx) => (
//                   <span
//                     key={idx}
//                     className={`px-2 py-1 rounded-full text-xs font-bold ${darkMode
//                       ? 'bg-white/5 border border-white/10'
//                       : 'bg-gray-100'
//                       }`}
//                   >
//                     {stat}
//                   </span>
//                 ))}
//               </div>

//               {/* Learn More */}
//               <div className="flex items-center gap-2 text-sm font-semibold text-cyan-400">
//                 <ArrowRight className="w-3 h-3" />
//                 <span>Learn more</span>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* 🚀 HOW IT WORKS */}
//       <section className="container mx-auto px-6 py-24">
//         <motion.div
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-4xl font-black mb-6">
//             How It <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Works</span>
//           </h2>
//           <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//             Simple 4-step process to revolutionize your attendance system
//           </p>
//         </motion.div>

//         <div className="relative">
//           {/* Connection Line */}
//           <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 -translate-y-1/2" />

//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {steps.map((step, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ opacity: 0, y: 50 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.2 }}
//                 className="relative text-center"
//               >
//                 {/* Step Number */}
//                 <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-black mx-auto mb-4 ${darkMode
//                   ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white'
//                   : 'bg-gradient-to-br from-cyan-400 to-blue-500 text-white'
//                   } shadow-lg`}>
//                   {i + 1}
//                 </div>

//                 {/* Step Card */}
//                 <div className={`p-6 rounded-2xl ${darkMode
//                   ? 'bg-white/5 border border-white/10'
//                   : 'bg-white border border-gray-200'
//                   } shadow-lg`}>
//                   <step.icon className="w-10 h-10 mx-auto mb-4 text-cyan-400" />
//                   <h3 className="text-lg font-bold mb-3">{step.title}</h3>
//                   <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//                     {step.desc}
//                   </p>
//                 </div>

//                 {/* Arrow for mobile */}
//                 {i < steps.length - 1 && (
//                   <div className="lg:hidden flex justify-center mt-4">
//                     <ArrowRight className="w-5 h-5 text-cyan-400" />
//                   </div>
//                 )}
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* 🚀 QR CODE SECTION - COMING SOON */}
//       <section className="container mx-auto px-6 py-24">
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.7 }}
//           viewport={{ once: true }}
//           className={`relative p-12 rounded-3xl border backdrop-blur-xl ${darkMode
//             ? 'bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border-cyan-500/30'
//             : 'bg-gradient-to-br from-cyan-100 to-blue-100 border-cyan-300'
//             }`}
//         >
//           <span className="absolute top-6 right-6 px-6 py-3 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold text-sm shadow-lg">
//             COMING SOON 🚀
//           </span>

//           <h3 className="text-3xl lg:text-4xl font-black mb-6">QR Code Attendance</h3>
//           <p className="text-lg max-w-2xl mb-10 opacity-80">
//             Scan a secure QR code for instant attendance. Combined with FaceGuard AI for dual verification.
//           </p>

//           <div className="grid md:grid-cols-3 gap-6">
//             {[
//               { icon: ScanLine, text: 'Instant Scan', desc: 'Quick QR code scanning' },
//               { icon: ShieldCheck, text: 'Secure Tokens', desc: 'Encrypted QR tokens' },
//               { icon: Smartphone, text: 'Mobile Friendly', desc: 'Works on all devices' },
//             ].map((item, i) => (
//               <div
//                 key={i}
//                 className={`flex items-center gap-4 p-6 rounded-2xl border ${darkMode ? 'bg-white/5 border-cyan-500/30' : 'bg-white border-cyan-300'
//                   }`}
//               >
//                 <item.icon className="w-8 h-8 text-cyan-400" />
//                 <div>
//                   <span className="text-lg font-semibold block">{item.text}</span>
//                   <span className="text-sm opacity-80">{item.desc}</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </motion.div>
//       </section>


//       {/* 🚀 FOOTER */}
//       <footer className={`py-12 ${darkMode ? 'bg-black/40' : 'bg-gray-100'} border-t ${darkMode ? 'border-white/10' : 'border-gray-200'}`}>
//         <div className="container mx-auto px-6">
//           <div className="text-center">
//             <div className="flex items-center justify-center gap-3 mb-6">
//               <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600">
//                 <Lock className="text-white w-5 h-5" />
//               </div>
//               <span className="text-2xl font-black">FaceGuard AI</span>
//             </div>

//             <p className={`mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//               © 2026 FaceGuard AI — Final Year Project
//               <br />
//               Department of Computer Science | University Approved
//             </p>

//             <div className="flex justify-center gap-6 text-sm">
//               <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
//               <a href="#" className="hover:text-cyan-400 transition-colors">Terms</a>
//               <a href="#" className="hover:text-cyan-400 transition-colors">Contact</a>
//             </div>
//           </div>
//         </div>
//       </footer>

//       {/* Back to Top Button */}
//       <motion.button
//         onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
//         className={`fixed bottom-6 right-6 p-3 rounded-full shadow-xl ${darkMode
//           ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white'
//           : 'bg-white text-gray-900'
//           }`}
//         whileHover={{ scale: 1.1 }}
//         whileTap={{ scale: 0.9 }}
//       >
//         <ArrowRight className="w-5 h-5 rotate-90" />
//       </motion.button>
//     </div>
//   )
// }// export default LandingPage












import React, { useRef, useEffect, useState, useCallback, Suspense, lazy } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  useMotionValue,
  animate,
  AnimatePresence,
} from 'framer-motion'

import {
  Brain,
  ShieldOff,
  BarChart3,
  Bell,
  Lock,
  Menu,
  X,
  Award,
  TrendingUp,
  ShieldCheck,
  ScanLine,
  Smartphone,
  Zap,
  Users,
  Clock,
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  Star,
  Sparkles,
  Rocket,
  PlayCircle,
  Activity,
  Camera,
  Database,
} from 'lucide-react'

import { loadSlim } from '@tsparticles/slim'
import confetti from 'canvas-confetti'

import hero1 from '../assets/hero.png'
import hero2 from '../assets/hero2.png'
import hero3 from '../assets/hero3.png'

const heroImages = [hero1, hero2, hero3]

const Particles = lazy(() => import('@tsparticles/react'))

/* ================= ADVANCED COUNT UP ================= */
const CountUp = ({ end, suffix = '', duration = 2.5 }) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.floor(v))
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    if (inView && !hasAnimated) {
      setHasAnimated(true)
      animate(count, end, {
        duration: duration,
        ease: "easeOut",
        onUpdate: (latest) => {
          if (latest === end && end > 50) {
            confetti({
              particleCount: 20,
              spread: 70,
              origin: { y: 0.6 }
            })
          }
        }
      })
    }
  }, [inView, end, count, duration, hasAnimated])

  return (
    <motion.span ref={ref} className="inline-block">
      <motion.span className="inline-block min-w-[60px] text-center">
        {rounded}
      </motion.span>
      {suffix}
    </motion.span>
  )
}
/* =========================================== */

/* ================= TYPING EFFECT ================= */
const Typewriter = ({ text, speed = 50, delay = 0 }) => {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, speed)
      return () => clearTimeout(timeout)
    } else {
      setIsComplete(true)
    }
  }, [currentIndex, text, speed])

  return (
    <span className="inline-block">
      {displayText}
      {!isComplete && (
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="ml-1"
        >
          |
        </motion.span>
      )}
    </span>
  )
}
/* =========================================== */

export default function LandingPage() {
  const navigate = useNavigate()
  const { darkMode, toggleDarkMode } = useTheme()

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoading, setIsLoading] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const containerRef = useRef(null)

  // Reduced motion detection
  useEffect(() => {
    if (typeof window === 'undefined') return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const handler = (e) => setReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // Preloader logic
  useEffect(() => {
    const handleLoad = () => setIsLoading(false)
    const timeout = setTimeout(() => setIsLoading(false), 4000) // fallback

    if (document.readyState === 'complete') {
      setIsLoading(false)
    } else {
      window.addEventListener('load', handleLoad)
    }

    return () => {
      clearTimeout(timeout)
      window.removeEventListener('load', handleLoad)
    }
  }, [])

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height

    mouseX.set((e.clientX - rect.left - rect.width / 2) / 20)
    mouseY.set((e.clientY - rect.top - rect.height / 2) / 20)

    setMousePosition({ x, y })
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      const currentScroll = window.scrollY
      setScrollProgress(currentScroll / totalScroll)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isHovered) return
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
    }, 3500)
    return () => clearInterval(interval)
  }, [isHovered])

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine)
  }, [])

  const particlesOptions = {
    background: { color: { value: 'transparent' } },
    fpsLimit: 60,
    interactivity: {
      events: {
        onHover: {
          enable: !reducedMotion,
          mode: 'trail',
        },
        onClick: {
          enable: true,
          mode: 'push',
        },
        resize: true,
      },
      modes: {
        trail: {
          delay: 0.1,
          quantity: 3,
        },
        push: {
          quantity: 4,
        },
      },
    },
    particles: {
      color: {
        value: darkMode ? ['#06b6d4', '#8b5cf6', '#10b981'] : ['#0891b2', '#7c3aed', '#059669']
      },
      links: {
        color: darkMode ? '#ffffff' : '#000000',
        distance: 150,
        enable: true,
        opacity: 0.1,
        width: 1,
      },
      collisions: { enable: true },
      move: {
        direction: 'none',
        enable: true,
        outModes: { default: 'bounce' },
        random: true,
        speed: 1,
        straight: false,
      },
      number: {
        value: reducedMotion ? 0 : 80,
        density: { enable: true, area: 800 },
      },
      opacity: {
        value: 0.3,
        animation: { enable: true, speed: 1, minimumValue: 0.1 },
      },
      shape: { type: ['circle', 'triangle', 'polygon'] },
      size: {
        value: { min: 1, max: 5 },
        animation: { enable: true, speed: 3, minimumValue: 0.1 },
      },
    },
    detectRetina: true,
  }

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  const features = [
    {
      icon: Brain,
      title: 'Neural Face Recognition',
      desc: 'Deep learning algorithms with 99.9% accuracy in real-time identification',
      gradient: 'from-purple-500 to-pink-500',
      stats: ['99.9% Accuracy', '0.3s Recognition', 'Real-time']
    },
    {
      icon: ShieldOff,
      title: 'Anti-Spoofing Shield',
      desc: 'Multi-layer biometric verification prevents proxy and fake attendance',
      gradient: 'from-cyan-500 to-blue-500',
      stats: ['3D Liveness', 'Anti-Proxy', 'Fake Detection']
    },
    {
      icon: BarChart3,
      title: 'Predictive Analytics',
      desc: 'AI-driven insights with predictive attendance patterns and trends',
      gradient: 'from-green-500 to-emerald-500',
      stats: ['Live Dashboard', 'Predictive AI', 'Smart Reports']
    },
    {
      icon: Bell,
      title: 'Intelligent Alerts',
      desc: 'Smart notifications for attendance thresholds and anomalies detection',
      gradient: 'from-orange-500 to-red-500',
      stats: ['Real-time Alerts', 'Custom Rules', 'Auto Actions']
    },
  ]

  const steps = [
    { icon: Camera, title: 'Capture', desc: 'Camera captures face in real-time' },
    { icon: Brain, title: 'Process', desc: 'AI processes facial features' },
    { icon: CheckCircle2, title: 'Verify', desc: 'System verifies and marks attendance' },
    { icon: Database, title: 'Store', desc: 'Data securely stored in cloud' },
  ]

  return (
    <>
      {/* Preloader */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-gray-900 via-[#0a0e27] to-[#1a1f4d]"
          >
            <div className="text-center">
              <motion.div
                className="relative p-5 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 shadow-2xl mb-8 mx-auto w-fit"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                <Lock className="text-white w-12 h-12" />
              </motion.div>
              <h1 className="text-4xl font-black text-white mb-2">FaceGuard AI</h1>
              <p className="text-xl text-cyan-400 mb-8">Loading intelligent attendance...</p>
              <div className="h-1 w-64 bg-white/20 rounded-full overflow-hidden mx-auto">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
                  animate={{ x: [-256, 256] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className={`relative min-h-screen overflow-hidden ${darkMode
          ? 'bg-gradient-to-br from-gray-900 via-[#0a0e27] to-[#1a1f4d] text-white'
          : 'bg-gradient-to-br from-gray-50 via-blue-50/50 to-cyan-50/50 text-gray-900'
          } transition-all duration-1000 ${isLoading ? 'opacity-0' : 'opacity-100 transition-opacity duration-1000'}`}
      >
        {/* Lazy Particles Background */}
        <Suspense fallback={null}>
          {!reducedMotion && (
            <Particles
              id="tsparticles"
              init={particlesInit}
              options={particlesOptions}
              className="absolute inset-0 -z-10"
            />
          )}
        </Suspense>

        {/* Dynamic Gradient Overlay based on mouse position */}
        <motion.div
          className="fixed inset-0 pointer-events-none -z-10 opacity-30"
          animate={{
            background: [
              `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(6, 182, 212, 0.3) 0%, transparent 50%)`,
              `radial-gradient(circle at ${(1 - mousePosition.x) * 100}% ${(1 - mousePosition.y) * 100}%, rgba(139, 92, 246, 0.3) 0%, transparent 50%)`
            ]
          }}
          transition={{ duration: 0.5 }}
        />

        {/* Scroll Progress Bar */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-2 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 z-50 origin-left"
          style={{ scaleX }}
        />

        {/* Floating Elements */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/4 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
        />

        {/* NAVBAR */}
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className={`sticky top-0 z-50 backdrop-blur-2xl ${darkMode
            ? 'bg-black/40 border-b border-white/10 shadow-2xl shadow-cyan-500/10'
            : 'bg-white/80 border-b border-gray-200/50 shadow-2xl shadow-gray-200/50'
            }`}
        >
          <div className="container mx-auto px-6 py-4">
            <div className="flex justify-between items-center">
              {/* Logo */}
              <motion.div
                className="flex items-center gap-4 cursor-pointer group"
                whileHover={{ scale: 1.05 }}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                <motion.div
                  className="relative p-3 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 shadow-2xl shadow-cyan-500/50 group-hover:shadow-cyan-500/100 transition-shadow"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.7 }}
                >
                  <Lock className="text-white w-7 h-7" />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-1 rounded-2xl border-2 border-cyan-500/50"
                  />
                </motion.div>
                <div>
                  <span className="text-3xl font-black bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                    FaceGuard AI
                  </span>
                  <motion.div
                    className="text-xs font-semibold text-cyan-500 flex items-center gap-1"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Sparkles className="w-3 h-3" />
                    Smart Attendance System
                  </motion.div>
                </div>
              </motion.div>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center gap-8">
                {['Features', 'How It Works', 'Pricing', 'Contact'].map((item) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className={`font-semibold text-sm uppercase tracking-wider relative group ${darkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}
                    whileHover={{ y: -2 }}
                  >
                    {item}
                    <motion.span
                      className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 group-hover:w-full transition-all duration-300"
                    />
                  </motion.a>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4">
                {/* Theme Toggle */}
                <motion.button
                  onClick={toggleDarkMode}
                  className={`relative p-3 rounded-xl overflow-hidden group ${darkMode
                    ? 'bg-gradient-to-br from-gray-800 to-gray-900'
                    : 'bg-gradient-to-br from-gray-100 to-gray-200'
                    } shadow-xl outline-none focus-visible:ring-4 focus-visible:ring-cyan-500/50`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  whileFocus={{ scale: 1.15 }}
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

                {/* Main CTA */}
                <motion.button
                  onClick={() => navigate('/login')}
                  className="hidden md:flex items-center gap-3 px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-bold shadow-2xl shadow-cyan-500/50 hover:shadow-cyan-500/100 transition-all group outline-none focus-visible:ring-4 focus-visible:ring-cyan-500/70"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: '0 25px 50px rgba(6, 182, 212, 0.5)',
                    y: -2
                  }}
                  whileTap={{ scale: 0.95 }}
                  whileFocus={{ scale: 1.05, boxShadow: '0 25px 50px rgba(6, 182, 212, 0.5)' }}
                >
                  <span>Get Started</span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.div>
                  <motion.div
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity -z-10"
                  />
                </motion.button>

                {/* Mobile Menu Toggle */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="lg:hidden p-3 rounded-xl bg-white/10 outline-none focus-visible:ring-4 focus-visible:ring-cyan-500/50"
                >
                  <AnimatePresence mode="wait">
                    {mobileMenuOpen ? (
                      <motion.div
                        key="close"
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                      >
                        <X className="w-6 h-6" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="menu"
                        initial={{ rotate: 90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -90, opacity: 0 }}
                      >
                        <Menu className="w-6 h-6" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className={`lg:hidden overflow-hidden ${darkMode ? 'bg-black/90' : 'bg-white/95'
                  }`}
              >
                <div className="container mx-auto px-6 py-6 space-y-4">
                  {['Features', 'How It Works', 'Pricing', 'Contact'].map((item) => (
                    <a
                      key={item}
                      href={`#${item.toLowerCase().replace(' ', '-')}`}
                      className={`block py-3 text-lg font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'
                        }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>

        {/* HERO SECTION */}
        <section className="relative container mx-auto px-6 pt-24 pb-32 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden -z-10">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 rounded-full blur-3xl"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="inline-flex items-center gap-3 mb-8 px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-white/10 backdrop-blur-xl"
              >
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  AI-POWERED ATTENDANCE 2.0
                </span>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 bg-green-500 rounded-full"
                />
              </motion.div>

              <h1 className="text-4xl lg:text-6xl xl:text-7xl font-black mb-8 leading-tight">
                <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                  Intelligent
                </span>
                <span className="block bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Attendance
                </span>
                <span className="block text-3xl lg:text-4xl mt-4">
                  Powered by <span className="font-black text-cyan-400">Face AI</span>
                </span>
              </h1>

              <div className="mb-10">
                <p className="text-xl opacity-90 mb-4">
                  <Typewriter
                    text="Revolutionizing university attendance with cutting-edge facial recognition AI"
                    speed={30}
                  />
                </p>
                <p className="text-lg opacity-80">
                  99.9% accuracy • Real-time processing • Military-grade security
                </p>
              </div>

              <div className="flex flex-wrap gap-3 mb-10">
                {['🚀 0.3s Recognition', '🔒 Anti-Spoofing', '📊 Live Analytics', '☁️ Cloud Sync'].map((tag, i) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className={`px-4 py-2 rounded-xl text-sm font-bold ${darkMode
                      ? 'bg-white/5 border border-white/10 backdrop-blur-xl'
                      : 'bg-white/80 border border-gray-200 shadow-lg'
                      }`}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <motion.button
                  onClick={() => navigate('/login')}
                  className="group relative px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-bold text-lg shadow-2xl shadow-cyan-500/50 outline-none focus-visible:ring-4 focus-visible:ring-cyan-500/70"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: '0 30px 60px rgba(6, 182, 212, 0.6)',
                  }}
                  whileTap={{ scale: 0.95 }}
                  whileFocus={{ scale: 1.05, boxShadow: '0 30px 60px rgba(6, 182, 212, 0.6)' }}
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Start Free Trial
                    <motion.div
                      animate={{ x: [0, 8, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                      <Rocket className="w-5 h-5" />
                    </motion.div>
                  </span>
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                </motion.button>

                <motion.button
                  onClick={() => {
                    confetti({
                      particleCount: 100,
                      spread: 70,
                      origin: { y: 0.6 }
                    })
                  }}
                  className={`group px-8 py-4 rounded-2xl font-bold text-lg border-2 flex items-center gap-3 ${darkMode
                    ? 'border-cyan-500/30 hover:bg-cyan-500/10'
                    : 'border-cyan-300 hover:bg-cyan-50'
                    } outline-none focus-visible:ring-4 focus-visible:ring-cyan-500/50`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  whileFocus={{ scale: 1.05 }}
                >
                  <PlayCircle className="w-6 h-6 text-cyan-500" />
                  Watch Demo
                </motion.button>
              </div>

              <motion.div
                className="mt-16 flex items-center gap-3 text-sm opacity-60"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <ChevronDown className="w-5 h-5" />
                <span>Scroll to explore features</span>
              </motion.div>
            </motion.div>

            {/* Right - Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: 180 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div className="absolute -inset-8 bg-gradient-to-tr from-cyan-500/20 via-purple-500/20 to-pink-500/20 blur-3xl rounded-3xl" />

              <motion.div
                style={{
                  rotateX: useTransform(mouseY, [-100, 100], [10, -10]),
                  rotateY: useTransform(mouseX, [-100, 100], [-10, 10]),
                }}
                className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 backdrop-blur-xl"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    src={heroImages[currentImageIndex]}
                    alt="FaceGuard AI Demo"
                    className="w-full h-[450px] object-cover"
                    initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      filter: 'blur(0px)',
                    }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.8 }}
                  />
                </AnimatePresence>

                <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-sm shadow-xl flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  LIVE AI PROCESSING
                </div>

                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-xl font-black text-green-400">99.9%</div>
                      <div className="text-xs opacity-80">Accuracy</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-black text-cyan-400">0.3s</div>
                      <div className="text-xs opacity-80">Speed</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-black text-purple-400">100%</div>
                      <div className="text-xs opacity-80">Secure</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 360]
                }}
                transition={{
                  y: { duration: 3, repeat: Infinity },
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" }
                }}
                className="absolute -top-6 -left-6 p-4 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-2xl"
              >
                <Brain className="w-6 h-6" />
              </motion.div>

              <motion.div
                animate={{
                  y: [0, 15, 0],
                  rotate: [0, -360]
                }}
                transition={{
                  y: { duration: 4, repeat: Infinity },
                  rotate: { duration: 25, repeat: Infinity, ease: "linear" }
                }}
                className="absolute -bottom-6 -right-6 p-4 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 text-white shadow-2xl"
              >
                <ShieldCheck className="w-6 h-6" />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section id="features" className="container mx-auto px-6 py-24 relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            <div className="inline-block mb-6 px-6 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30">
              <span className="text-cyan-400 font-bold">POWERFUL FEATURES</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black mb-6">
              Next-Gen <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">AI Capabilities</span>
            </h2>
            <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Built with cutting-edge artificial intelligence to deliver unprecedented accuracy and efficiency
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, type: "spring" }}
                whileHover={{
                  y: -15,
                  scale: 1.02,
                  boxShadow: darkMode
                    ? '0 30px 60px rgba(6, 182, 212, 0.2)'
                    : '0 30px 60px rgba(6, 182, 212, 0.1)'
                }}
                className={`group relative p-6 rounded-2xl overflow-hidden ${darkMode
                  ? 'bg-gradient-to-b from-white/5 to-transparent border border-white/10'
                  : 'bg-white border border-gray-200'
                  } shadow-xl hover:shadow-2xl transition-all duration-500`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                <motion.div
                  className={`relative mb-6 p-4 rounded-xl bg-gradient-to-br ${f.gradient} w-fit group-hover:scale-110 transition-transform duration-500`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.7 }}
                >
                  <f.icon className="w-8 h-8 text-white" />
                  <div className="absolute -inset-1 rounded-xl border-2 border-white/30 animate-ping" />
                </motion.div>

                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className={`text-sm leading-relaxed mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {f.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {f.stats.map((stat, idx) => (
                    <span
                      key={idx}
                      className={`px-2 py-1 rounded-full text-xs font-bold ${darkMode
                        ? 'bg-white/5 border border-white/10'
                        : 'bg-gray-100'
                        }`}
                    >
                      {stat}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-sm font-semibold text-cyan-400">
                  <ArrowRight className="w-3 h-3" />
                  <span>Learn more</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>



{/* HOW IT WORKS */}
<section id="how-it-works" className="container mx-auto px-6 py-24">
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    className="text-center mb-16"
  >
    <h2 className="text-4xl font-black mb-6">
      How It{" "}
      <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
        Works
      </span>
    </h2>
    <p
      className={`text-lg max-w-2xl mx-auto ${
        darkMode ? "text-gray-400" : "text-gray-600"
      }`}
    >
      Simple 4-step process to revolutionize your attendance system
    </p>
  </motion.div>

  <div className="relative">
    {/* ❌ LINE REMOVED FROM HERE */}

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {steps.map((step, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.2 }}
          className="relative text-center"
        >
          {/* Step Number */}
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-black mx-auto mb-4 ${
              darkMode
                ? "bg-gradient-to-br from-cyan-500 to-blue-600 text-white"
                : "bg-gradient-to-br from-cyan-400 to-blue-500 text-white"
            } shadow-lg`}
          >
            {i + 1}
          </div>

          {/* Card */}
          <div
            className={`p-6 rounded-2xl ${
              darkMode
                ? "bg-white/5 border border-white/10"
                : "bg-white border border-gray-200"
            } shadow-lg`}
          >
            <step.icon className="w-10 h-10 mx-auto mb-4 text-cyan-400" />
            <h3 className="text-lg font-bold mb-3">{step.title}</h3>
            <p
              className={`text-sm ${
                darkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              {step.desc}
            </p>
          </div>

          {/* Mobile Arrow */}
          {i < steps.length - 1 && (
            <div className="lg:hidden flex justify-center mt-4">
              <ArrowRight className="w-5 h-5 text-cyan-400" />
            </div>
          )}
        </motion.div>
      ))}
    </div>
  </div>
</section>


        {/* "HOW IT WORKS
        <section id="how-it-works" className="container mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black mb-6">
              How It <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Works</span>
            </h2>
            <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Simple 4-step process to revolutionize your attendance system
            </p>
          </motion.div>

          <div className="relative">
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 -translate-y-1/2" />

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="relative text-center"
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-black mx-auto mb-4 ${darkMode
                    ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white'
                    : 'bg-gradient-to-br from-cyan-400 to-blue-500 text-white'
                    } shadow-lg`}>
                    {i + 1}
                  </div>

                  <div className={`p-6 rounded-2xl ${darkMode
                    ? 'bg-white/5 border border-white/10'
                    : 'bg-white border border-gray-200'
                    } shadow-lg`}>
                    <step.icon className="w-10 h-10 mx-auto mb-4 text-cyan-400" />
                    <h3 className="text-lg font-bold mb-3">{step.title}</h3>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {step.desc}
                    </p>
                  </div>

                  {i < steps.length - 1 && (
                    <div className="lg:hidden flex justify-center mt-4">
                      <ArrowRight className="w-5 h-5 text-cyan-400" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
" */}
        {/* QR CODE SECTION - COMING SOON */}
        <section className="container mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className={`relative p-12 rounded-3xl border backdrop-blur-xl ${darkMode
              ? 'bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border-cyan-500/30'
              : 'bg-gradient-to-br from-cyan-100 to-blue-100 border-cyan-300'
              }`}
          >
            <span className="absolute top-6 right-6 px-6 py-3 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold text-sm shadow-lg">
              COMING SOON 🚀
            </span>

            <h3 className="text-3xl lg:text-4xl font-black mb-6">QR Code Attendance</h3>
            <p className="text-lg max-w-2xl mb-10 opacity-80">
              Scan a secure QR code for instant attendance. Combined with FaceGuard AI for dual verification.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: ScanLine, text: 'Instant Scan', desc: 'Quick QR code scanning' },
                { icon: ShieldCheck, text: 'Secure Tokens', desc: 'Encrypted QR tokens' },
                { icon: Smartphone, text: 'Mobile Friendly', desc: 'Works on all devices' },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-4 p-6 rounded-2xl border ${darkMode ? 'bg-white/5 border-cyan-500/30' : 'bg-white border-cyan-300'
                    }`}
                >
                  <item.icon className="w-8 h-8 text-cyan-400" />
                  <div>
                    <span className="text-lg font-semibold block">{item.text}</span>
                    <span className="text-sm opacity-80">{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* FOOTER */}
        <footer className={`py-12 ${darkMode ? 'bg-black/40' : 'bg-gray-100'} border-t ${darkMode ? 'border-white/10' : 'border-gray-200'}`}>
          <div className="container mx-auto px-6">
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600">
                  <Lock className="text-white w-5 h-5" />
                </div>
                <span className="text-2xl font-black">FaceGuard AI</span>
              </div>

              <p className={`mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                © 2026 FaceGuard AI — Final Year Project
                <br />
                Department of Software Engineering  | University Of Sindh
              </p>

              <div className="flex justify-center gap-6 text-sm">
                <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-cyan-400 transition-colors">Terms</a>
                <a href="#" className="hover:text-cyan-400 transition-colors">Contact</a>
              </div>
            </div>
          </div>
        </footer>

        {/* Back to Top Button */}
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`fixed bottom-6 right-6 p-3 rounded-full shadow-xl outline-none focus-visible:ring-4 focus-visible:ring-cyan-500/50 ${darkMode
            ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white'
            : 'bg-white text-gray-900'
            }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          whileFocus={{ scale: 1.1 }}
        >
          <ArrowRight className="w-5 h-5 rotate-90" />
        </motion.button>
      </div>
    </>
  )
}









