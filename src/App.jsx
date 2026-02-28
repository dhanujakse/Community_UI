import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Home, Users, Calendar, Award, Layout, GalleryHorizontalEnd,
    MessageSquare, User, Settings, LogOut, Info,
    Shield, Activity, Github, Linkedin,
    ExternalLink, Trophy, Cpu, Search, Menu, X,
    Bell, CheckCircle2, Star, PlusCircle, Zap, Wrench, Mic, Lock, ClipboardList
} from 'lucide-react'

import SophisticatedScene from './components/SophisticatedScene'
import Intro from './components/Intro'

// --- SHARED COMPONENTS ---

const Sidebar = ({ isOpen, setIsOpen }) => {
    const location = useLocation()
    const menuItems = [
        { icon: Home, label: 'Home', path: '/' },
        { icon: Calendar, label: 'Events', path: '/events' },
        { icon: Users, label: 'Teams', path: '/teams' },
        { icon: Trophy, label: 'Leaderboard', path: '/leaderboard' },
        { icon: MessageSquare, label: 'Feed', path: '/feed' },
        { icon: GalleryHorizontalEnd, label: 'Gallery', path: '/gallery' },
        { icon: Info, label: 'About', path: '/about' },
    ]

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.aside
                    initial={{ x: -300 }}
                    animate={{ x: 0 }}
                    exit={{ x: -300 }}
                    className="sidebar fixed top-0 left-0 h-full z-50 w-72 bg-[#020208]/90 backdrop-blur-xl border-r border-[#00f5ff]/20 p-6 flex flex-col"
                >
                    <div className="flex items-center justify-between gap-3 mb-12">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#00f5ff]/10 rounded-xl flex items-center justify-center border border-[#00f5ff]/30 shadow-[0_0_15px_rgba(0,245,255,0.2)]">
                                <Shield className="text-[#00f5ff] w-6 h-6" />
                            </div>
                            <div>
                                <h1 className="text-lg font-heading font-black leading-none text-white tracking-widest">AI × CYBER</h1>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-[#00f5ff] hover:text-white">
                            <X size={24} />
                        </button>
                    </div>

                    <nav className="flex-1 space-y-2">
                        {menuItems.map(item => (
                            <Link
                                key={item.label}
                                to={item.path}
                                className={`nav-item flex items-center gap-4 px-4 py-3 rounded-lg transition-all ${location.pathname === item.path ? 'bg-[#00f5ff]/10 text-[#00f5ff] border border-[#00f5ff]/20 shadow-[inset_0_0_10px_rgba(0,245,255,0.1)]' : 'text-gray-400 hover:text-[#00f5ff] hover:bg-[#00f5ff]/5'}`}
                                onClick={() => setIsOpen(false)}
                            >
                                <item.icon size={20} className={location.pathname === item.path ? 'drop-shadow-[0_0_8px_rgba(0,245,255,0.8)]' : ''} />
                                <span className="font-bold tracking-wide">{item.label}</span>
                            </Link>
                        ))}
                    </nav>
                </motion.aside>
            )}
        </AnimatePresence>
    )
}

const Header = ({ toggleSidebar }) => (
    <header className="fixed top-0 w-full h-20 px-6 md:px-12 flex justify-between items-center z-40 bg-[#020208]/60 backdrop-blur-xl border-b border-[#00f5ff]/10">
        <div className="flex items-center gap-6">
            <button onClick={toggleSidebar} className="text-[#00f5ff] hover:text-white transition-colors p-2 rounded-lg hover:bg-[#00f5ff]/10">
                <Menu size={28} />
            </button>
        </div>
        <div className="flex items-center gap-6">
            <Link to="/login" className="text-white font-heading font-bold text-sm tracking-widest hover:text-[#00f5ff] transition-colors uppercase">Login</Link>
            <Link to="/signup" className="bg-[#00f5ff]/10 border border-[#00f5ff] text-[#00f5ff] hover:bg-[#00f5ff] hover:text-black font-heading font-bold text-sm tracking-widest uppercase px-6 py-2 rounded transition-all shadow-[0_0_10px_rgba(0,245,255,0.2)]">Sign Up</Link>
        </div>
    </header>
)

const Footer = () => (
    <footer className="w-full bg-[#020208] border-t border-[#00f5ff]/20 pt-16 pb-8 px-12 relative overflow-hidden mt-20">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00f5ff] to-transparent opacity-50"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-7xl mx-auto mb-12">
            <div>
                <div className="flex items-center gap-3 mb-6">
                    <Shield className="text-[#00f5ff] w-8 h-8 drop-shadow-[0_0_10px_rgba(0,245,255,0.8)]" />
                    <h2 className="font-heading font-black text-xl tracking-widest">AI × CYBER</h2>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">Build. Secure. Lead. The premier digital headquarters for AI and Cybersecurity enthusiasts.</p>
                <div className="flex gap-4">
                    <Github className="text-gray-400 hover:text-[#00f5ff] cursor-pointer drop-shadow-none hover:drop-shadow-[0_0_8px_rgba(0,245,255,0.8)] transition-all" size={20} />
                    <Linkedin className="text-gray-400 hover:text-[#00f5ff] cursor-pointer drop-shadow-none hover:drop-shadow-[0_0_8px_rgba(0,245,255,0.8)] transition-all" size={20} />
                </div>
            </div>
            <div>
                <h4 className="font-heading font-bold text-white mb-6 uppercase tracking-widest">Explore</h4>
                <ul className="space-y-3 text-sm text-gray-400">
                    <li><Link to="/about" className="hover:text-[#00f5ff] transition-colors">About Us</Link></li>
                    <li><Link to="/events" className="hover:text-[#00f5ff] transition-colors">Events</Link></li>
                    <li><Link to="/teams" className="hover:text-[#00f5ff] transition-colors">Teams</Link></li>
                    <li><Link to="/gallery" className="hover:text-[#00f5ff] transition-colors">Gallery</Link></li>
                </ul>
            </div>
            <div>
                <h4 className="font-heading font-bold text-white mb-6 uppercase tracking-widest">Community</h4>
                <ul className="space-y-3 text-sm text-gray-400">
                    <li><Link to="/leaderboard" className="hover:text-[#00f5ff] transition-colors">Leaderboard</Link></li>
                    <li><Link to="/feed" className="hover:text-[#00f5ff] transition-colors">Feed</Link></li>
                    <li><Link to="/contact" className="hover:text-[#00f5ff] transition-colors">Contact</Link></li>
                </ul>
            </div>
            <div>
                <h4 className="font-heading font-bold text-white mb-6 uppercase tracking-widest">Legal</h4>
                <ul className="space-y-3 text-sm text-gray-400">
                    <li><Link to="/policies" className="hover:text-[#00f5ff] transition-colors">Privacy Policy</Link></li>
                    <li><Link to="/policies" className="hover:text-[#00f5ff] transition-colors">Terms of Service</Link></li>
                    <li><Link to="/policies" className="hover:text-[#00f5ff] transition-colors">Code of Conduct</Link></li>
                </ul>
            </div>
        </div>
        <div className="text-center text-xs text-gray-600 border-t border-white/5 pt-8">
            &copy; {new Date().getFullYear()} AI × Cybersecurity Community. All rights reserved.
        </div>
    </footer>
)

// --- PAGES ---

// Use a simple counter hook for "count-up" animation
const useCounter = (end, duration) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        let startTime = null;
        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }, [end, duration]);
    return count;
};

const HomePage = () => {
    const members = useCounter(1240, 2000);
    const projects = useCounter(145, 2000);
    const hackathons = useCounter(12, 2000);
    const score = useCounter(9450, 2000);

    const eventCategories = [
        { icon: Zap, label: 'Hackathons', route: '/events?filter=hackathons' },
        { icon: Wrench, label: 'Workshops', route: '/events?filter=workshops' },
        { icon: Mic, label: 'Conferences', route: '/events?filter=conferences' },
        { icon: Lock, label: 'CTF Challenges', route: '/events?filter=ctf' },
        { icon: ClipboardList, label: 'Poster Presentations', route: '/events?filter=posters' }
    ]

    return (
        <div className="w-full">
            {/* 1. Hero Section */}
            <section className="relative w-full h-screen flex flex-col justify-center items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <SophisticatedScene />
                </div>

                <div className="z-10 text-center max-w-5xl px-6 pt-20">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}>
                        <h1 className="font-heading text-6xl md:text-8xl font-black text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.5)] mb-6 tracking-tighter uppercase">
                            AI × Cybersecurity
                        </h1>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.6 }}>
                        <p className="font-heading text-2xl md:text-4xl font-bold text-[#00f5ff] tracking-widest uppercase mb-4 drop-shadow-[0_0_10px_rgba(0,245,255,0.8)]">
                            Not a Club. A Community.
                        </p>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.0 }}>
                        <p className="font-heading text-xl md:text-2xl font-bold text-[#39ff14] tracking-[0.3em] uppercase mb-12 drop-shadow-[0_0_10px_rgba(57,255,20,0.8)]">
                            Build. Secure. Lead.
                        </p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.5 }} className="flex flex-wrap justify-center gap-6">
                        <Link to="/events" className="bg-[#00f5ff] text-black px-8 py-4 font-heading font-black tracking-widest uppercase rounded shadow-[0_0_20px_rgba(0,245,255,0.6)] hover:scale-105 hover:bg-white transition-all">
                            Explore Events
                        </Link>
                        <Link to="/signup" className="border-2 border-[#00f5ff] text-[#00f5ff] px-8 py-4 font-heading font-black tracking-widest uppercase rounded shadow-[inset_0_0_15px_rgba(0,245,255,0.2)] hover:bg-[#00f5ff]/10 hover:shadow-[inset_0_0_25px_rgba(0,245,255,0.4)] transition-all">
                            Join Community
                        </Link>
                    </motion.div>
                </div>

                {/* News Ticker Beneath Hero */}
                <div className="absolute bottom-0 w-full bg-[#020208]/80 backdrop-blur-md border-y border-[#ff2244]/30 py-3 z-20 overflow-hidden shadow-[0_0_15px_rgba(255,34,68,0.2)]">
                    <div className="whitespace-nowrap animate-[scroll-horizontal_20s_linear_infinite] inline-block font-heading font-bold text-sm tracking-widest text-white uppercase">
                        <span className="text-[#ff2244] mx-4 drop-shadow-[0_0_5px_rgba(255,34,68,0.8)]">🔴 LIVE: Hackathon Registration Open</span> •
                        <span className="text-[#39ff14] mx-4">Workshop: Prompt Injection Defense</span> •
                        <span className="text-[#00f5ff] mx-4">CTF Challenge #7 Begins in 24h</span> •
                        <span className="text-[#ff2244] mx-4 drop-shadow-[0_0_5px_rgba(255,34,68,0.8)]">🔴 LIVE: Hackathon Registration Open</span> •
                        <span className="text-[#39ff14] mx-4">Workshop: Prompt Injection Defense</span> •
                        <span className="text-[#00f5ff] mx-4">CTF Challenge #7 Begins in 24h</span>
                    </div>
                </div>
            </section>

            {/* 2. Event Categories */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
                <h3 className="font-heading text-3xl font-black text-center text-white mb-12 uppercase tracking-widest"><span className="text-[#00f5ff]">Operational</span> Sectors</h3>
                <div className="flex flex-wrap justify-center gap-6">
                    {eventCategories.map((cat, i) => (
                        <Link key={i} to={cat.route} className="glass p-6 flex flex-col items-center justify-center gap-4 w-48 hover:bg-[#020208]/80 hover:-translate-y-2 hover:border-[#39ff14]/50 hover:shadow-[0_0_20px_rgba(57,255,20,0.2),inset_0_0_15px_rgba(57,255,20,0.1)] transition-all group">
                            <cat.icon size={40} className="text-gray-400 group-hover:text-[#39ff14] drop-shadow-none group-hover:drop-shadow-[0_0_10px_rgba(57,255,20,0.8)] transition-all" />
                            <span className="font-heading font-bold font-sm text-center uppercase tracking-wide group-hover:text-[#39ff14] transition-colors">{cat.label}</span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* 3. Stats / Highlights */}
            <section className="py-24 px-6 bg-[#00f5ff]/5 border-y border-[#00f5ff]/10">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { label: 'Active Members', value: members + '+' },
                        { label: 'Projects Built', value: projects },
                        { label: 'Hackathons', value: hackathons },
                        { label: 'Community Score', value: score.toLocaleString() }
                    ].map((stat, i) => (
                        <div key={i} className="glass p-8 text-center border-[#00f5ff]/20 shadow-[inset_0_0_20px_rgba(0,245,255,0.05)]">
                            <div className="font-heading text-5xl font-black text-[#00f5ff] mb-2 drop-shadow-[0_0_10px_rgba(0,245,255,0.5)]">{stat.value}</div>
                            <div className="font-bold text-gray-400 uppercase tracking-widest text-sm">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}

const ProfilePage = () => (
    <div className="pt-32 px-12 pb-20 max-w-6xl mx-auto">
        <div className="glass p-12 relative overflow-hidden border-[#00f5ff]/20">
            <div className="absolute top-0 right-0 p-8 flex gap-4">
                <Github size={24} className="text-gray-400 hover:text-[#00f5ff] cursor-pointer" />
                <Linkedin size={24} className="text-gray-400 hover:text-[#00f5ff] cursor-pointer" />
            </div>
            <div className="flex flex-col md:flex-row gap-12 items-start">
                <div className="relative">
                    <div className="w-48 h-48 rounded-xl bg-gradient-to-br from-[#00f5ff] to-[#39ff14] p-[2px] shadow-[0_0_20px_rgba(0,245,255,0.4)]">
                        <div className="w-full h-full bg-[#020208] rounded-[10px] flex items-center justify-center text-6xl font-heading font-black text-white">AR</div>
                    </div>
                    <div className="absolute -bottom-4 -right-4 bg-[#00f5ff] text-black p-3 rounded-lg shadow-xl">
                        <CheckCircle2 size={24} />
                    </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                    <h2 className="text-5xl font-heading font-black mb-2 uppercase tracking-tight text-white">Alex Rivera</h2>
                    <p className="text-[#39ff14] font-heading font-bold text-sm tracking-[0.3em] uppercase mb-6">Senior Security Architect</p>
                    <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-2xl">
                        Focusing on AI-driven exploit automation and defensive neural models.
                        Currently leading the "VoidGate" squad for the upcoming Cyber-Sentinel Hackathon.
                    </p>
                    <div className="flex flex-wrap gap-3 mb-10 justify-center md:justify-start">
                        {['AI', 'LLM Sec', 'Rust', 'Cloud'].map(skill => (
                            <span key={skill} className="px-5 py-2 rounded border border-[#00f5ff] text-[#00f5ff] shadow-[inset_0_0_10px_rgba(0,245,255,0.2)] text-xs font-heading font-bold uppercase tracking-widest">{skill}</span>
                        ))}
                    </div>
                    <div className="grid grid-cols-3 gap-12 border-t border-white/10 pt-10">
                        <div>
                            <div className="text-4xl font-heading font-black text-white">12</div>
                            <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mt-1">Projects</div>
                        </div>
                        <div>
                            <div className="text-4xl font-heading font-black text-[#39ff14]">4.5k</div>
                            <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mt-1">XP Points</div>
                        </div>
                        <div>
                            <div className="text-4xl font-heading font-black text-[#00f5ff]">5</div>
                            <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mt-1">Badges</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
)

const AuthPage = ({ type }) => (
    <div className="pt-32 flex justify-center items-center min-h-[80vh]">
        <div className="glass auth-card border-[#00f5ff]/30 shadow-[0_0_40px_rgba(0,245,255,0.1)] relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0gMCAyMCBMIDIwIDAgTCA0MCAyMCBMIDIwIDQwIFoiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLCAyNDUsIDI1NSwgMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPgo8L3N2Zz4=')] opacity-50 z-0 mix-blend-screen"></div>
            <div className="relative z-10">
                <h2 className="text-3xl font-heading font-black uppercase mb-2 text-center text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">{type === 'login' ? 'System Login' : 'Join the Network'}</h2>
                <p className="text-gray-400 text-center mb-8 text-sm uppercase tracking-widest">Authenticate to access HQ</p>
                <form>
                    {type === 'signup' && (
                        <div className="form-group mb-4">
                            <label className="text-[10px] font-heading uppercase font-black text-gray-400 mb-2 block tracking-widest">Operator Name</label>
                            <input type="text" className="w-full bg-[#020208]/80 border border-white/20 rounded p-3 text-white focus:border-[#00f5ff] focus:shadow-[0_0_10px_rgba(0,245,255,0.3)] focus:outline-none transition-all font-sans" placeholder="John Doe" />
                        </div>
                    )}
                    <div className="form-group mb-4">
                        <label className="text-[10px] font-heading uppercase font-black text-gray-400 mb-2 block tracking-widest">Encrypted Comms (Email)</label>
                        <input type="email" className="w-full bg-[#020208]/80 border border-white/20 rounded p-3 text-white focus:border-[#00f5ff] focus:shadow-[0_0_10px_rgba(0,245,255,0.3)] focus:outline-none transition-all font-sans" placeholder="operator@domain.com" />
                    </div>
                    <div className="form-group mb-6">
                        <label className="text-[10px] font-heading uppercase font-black text-gray-400 mb-2 block tracking-widest">Access Key (Password)</label>
                        <input type="password" className="w-full bg-[#020208]/80 border border-white/20 rounded p-3 text-white focus:border-[#00f5ff] focus:shadow-[0_0_10px_rgba(0,245,255,0.3)] focus:outline-none transition-all font-sans" placeholder="••••••••" />
                    </div>

                    <button className="w-full bg-[#00f5ff] text-black hover:bg-white hover:shadow-[0_0_20px_rgba(0,245,255,0.6)] py-4 rounded font-heading uppercase font-black tracking-widest transition-all">
                        {type === 'login' ? 'Authorize Request' : 'Initialize Node'}
                    </button>
                    <button type="button" className="w-full mt-4 bg-[#020208] border border-gray-600 text-white hover:border-white py-4 rounded font-heading text-sm uppercase font-bold tracking-widest transition-all flex items-center justify-center gap-2">
                        <Github size={18} /> Authenticate via GitHub
                    </button>
                </form>
                <div className="mt-8 text-center text-xs text-gray-400 uppercase tracking-widest">
                    {type === 'login' ? (
                        <>New node? <Link to="/signup" className="text-[#00f5ff] font-bold hover:text-white transition-colors">Register here</Link></>
                    ) : (
                        <>Already synced? <Link to="/login" className="text-[#00f5ff] font-bold hover:text-white transition-colors">Login here</Link></>
                    )}
                </div>
            </div>
        </div>
    </div>
)

// --- MAIN APP COMPONENT ---

import { EventsPage, TeamsPage, FeedPage, LeaderboardPage, GalleryPage } from './pages'

const AboutPage = () => (
    <div className="pt-32 px-12 pb-20 max-w-7xl mx-auto min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <span className="font-heading text-[#00f5ff] text-sm tracking-widest uppercase font-bold mb-4 block">Classified Intel</span>
                    <h2 className="text-5xl md:text-7xl font-heading font-black uppercase tracking-tighter mb-12 text-white">Who We Are</h2>
                </motion.div>

                <div className="space-y-12">
                    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass p-8 border-l-4 border-l-[#39ff14] border-[#39ff14]/20">
                        <h3 className="text-2xl font-heading font-black mb-4 uppercase text-[#39ff14]">Why We Exist</h3>
                        <p className="text-gray-300 leading-relaxed">
                            The gap between theoretical AI models and real-world system exploitation is vast. We exist to bridge that gap. This community is a forge where students transform into elite operators through rigorous technical challenges.
                        </p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass p-8 border-l-4 border-l-[#00f5ff] border-[#00f5ff]/20">
                        <h3 className="text-2xl font-heading font-black mb-4 uppercase text-[#00f5ff]">Our Vision</h3>
                        <p className="text-gray-300 leading-relaxed">
                            To be the apex student community globally for offensive and defensive implementations of Artificial Intelligence.
                        </p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass p-8 border-l-4 border-l-[#ff2244] border-[#ff2244]/20">
                        <h3 className="text-2xl font-heading font-black mb-4 uppercase text-[#ff2244]">Our Mission</h3>
                        <p className="text-gray-300 leading-relaxed">
                            Equip members with advanced architectural knowledge, adversary simulation skills, and the leadership traits necessary to dominate the tech industry.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* 3D Cyber Shield Placeholder. Real ThreeJS would go here */}
            <div className="relative h-[600px] flex items-center justify-center">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,245,255,0.1)_0%,transparent_70%)] animate-pulse"></div>
                <motion.div
                    animate={{ rotateY: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="relative z-10 w-64 h-80 border-4 border-[#00f5ff] rounded-t-full rounded-b-3xl flex items-center justify-center shadow-[0_0_50px_rgba(0,245,255,0.4),inset_0_0_30px_rgba(0,245,255,0.3)] bg-black/40 backdrop-blur-sm"
                >
                    <Shield size={100} className="text-[#39ff14] drop-shadow-[0_0_20px_rgba(57,255,20,0.8)]" />
                </motion.div>
            </div>
        </div>
    </div>
)

const MainLayout = ({ children }) => {
    const location = useLocation()
    const hideLayout = ['/login', '/signup'].includes(location.pathname)
    const [sidebarOpen, setSidebarOpen] = useState(false)

    if (hideLayout) return <div className="w-full min-h-screen relative z-10">{children}</div>

    return (
        <div className="app-container relative z-10 w-full">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <div className="main-content flex-1 w-full transition-all duration-300" style={{ marginLeft: 0 }}>
                <Header toggleSidebar={() => setSidebarOpen(true)} />
                <div className="min-h-[80vh]">
                    {children}
                </div>
                <Footer />
            </div>
        </div>
    )
}

export default function App() {
    const [loading, setLoading] = useState(true)

    return (
        <Router>
            <div className="cyber-grid"></div>
            <AnimatePresence mode="wait">
                {loading ? (
                    <Intro key="intro" onComplete={() => setLoading(false)} />
                ) : (
                    <>
                        <MainLayout>
                            <Routes>
                                <Route path="/" element={<HomePage />} />
                                <Route path="/about" element={<AboutPage />} />
                                <Route path="/events" element={<EventsPage />} />
                                <Route path="/teams" element={<TeamsPage />} />
                                <Route path="/feed" element={<FeedPage />} />
                                <Route path="/leaderboard" element={<LeaderboardPage />} />
                                <Route path="/gallery" element={<GalleryPage />} />
                                <Route path="/profile" element={<ProfilePage />} />
                                <Route path="/login" element={<AuthPage type="login" />} />
                                <Route path="/signup" element={<AuthPage type="signup" />} />
                            </Routes>
                        </MainLayout>
                    </>
                )}
            </AnimatePresence>
        </Router>
    )
}
