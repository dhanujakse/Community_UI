import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Users, Calendar, Trophy, Activity, Shield, PlusCircle,
    Github, MessageSquare, Send, Heart, Share2, Star,
    Image as ImageIcon, Upload, X, ArrowUp, ArrowDown, Hash, AlertTriangle, Monitor, Lock
} from 'lucide-react'
import { Link } from 'react-router-dom'

export const EventsPage = () => {
    const [activeTab, setActiveTab] = useState('LIVE')
    const tabs = ['LIVE', 'UPCOMING', 'PAST']
    const events = [
        { id: 1, title: "Cyber-Sentinel Hackathon", type: "LIVE", date: "Present - March 15", desc: "Build anomaly detection systems under active adversary simulations. Win $5,000 in prizes.", rules: ["Max 4 per team", "Code must be open source", "No pre-existing models"], timeline: "Registration -> Qualifiers -> Final 24H", capacity: 45 },
        { id: 2, title: "Prompt Injection Defense", type: "LIVE", date: "Present - March 02", desc: "Workshop on defending LLMs against external prompt payloads.", rules: ["Individual only", "Bring your own laptop"], timeline: "10AM - 4PM", capacity: 120 },
        { id: 3, title: "Cipher Siege CTF", type: "UPCOMING", date: "April 05 - April 07", desc: "A competitive capture the flag event focusing on binary exploitation and cryptography.", rules: ["Max 5 per team", "No DDoS on infra"], timeline: "48 hours non-stop", capacity: 50 },
        { id: 4, title: "Project Alpha", type: "PAST", date: "Jan 2026", desc: "Our first internal hackathon.", winner: "VoidSquad", rules: [], timeline: "", capacity: 30 }
    ]

    const [selectedEvent, setSelectedEvent] = useState(null)

    return (
        <div className="pt-32 px-6 md:px-12 pb-20 max-w-7xl mx-auto">
            <div className="mb-12">
                <span className="font-heading text-[#00f5ff] text-sm tracking-widest uppercase font-bold block mb-4">Operations Center</span>
                <h2 className="text-5xl md:text-7xl font-heading font-black uppercase tracking-tighter text-white">Event Hub</h2>
            </div>

            {!selectedEvent ? (
                <>
                    <div className="flex gap-4 mb-10 border-b border-[#00f5ff]/20 pb-4 overflow-x-auto">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-6 py-2 font-heading font-bold uppercase tracking-widest rounded-t-lg transition-all ${activeTab === tab ? 'bg-[#00f5ff]/10 text-[#00f5ff] border-b-2 border-[#00f5ff] shadow-[inset_0_0_10px_rgba(0,245,255,0.1)]' : 'text-gray-500 hover:text-white'}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {events.filter(e => e.type === activeTab).map(event => (
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} key={event.id} className="glass p-8 flex flex-col justify-between hover:border-[#00f5ff]/50 hover:shadow-[0_0_20px_rgba(0,245,255,0.15)] transition-all">
                                <div>
                                    <div className="flex justify-between items-start mb-6">
                                        <div className={`px-3 py-1 rounded text-xs font-black uppercase tracking-widest ${event.type === 'LIVE' ? 'bg-[#ff2244]/20 text-[#ff2244] border border-[#ff2244]/50 animate-pulse' : event.type === 'UPCOMING' ? 'bg-[#39ff14]/20 text-[#39ff14] border border-[#39ff14]/50' : 'bg-gray-800 text-gray-400'}`}>
                                            {event.type} {event.type === 'LIVE' && '🔴'}
                                        </div>
                                        <span className="text-sm font-bold text-gray-400 font-heading">{event.date}</span>
                                    </div>
                                    <h3 className="text-2xl font-heading font-black mb-4 uppercase text-white">{event.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed mb-8">{event.desc}</p>
                                </div>
                                <button onClick={() => setSelectedEvent(event)} className="w-full bg-[#020208] border border-[#00f5ff]/50 text-[#00f5ff] hover:bg-[#00f5ff] hover:text-black py-3 rounded font-heading font-black uppercase tracking-widest transition-all">
                                    View Details &rarr;
                                </button>
                            </motion.div>
                        ))}
                        {events.filter(e => e.type === activeTab).length === 0 && (
                            <div className="col-span-2 text-center text-gray-500 py-20 font-heading uppercase tracking-widest">No operations matching this criteria.</div>
                        )}
                    </div>
                </>
            ) : (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass p-10 border-[#00f5ff]/30 shadow-[0_0_30px_rgba(0,245,255,0.1)]">
                    <button onClick={() => setSelectedEvent(null)} className="text-[#00f5ff] font-bold text-sm uppercase tracking-widest mb-8 hover:text-white flex items-center gap-2">
                        &larr; Back to Events
                    </button>
                    <div className="flex items-center gap-4 mb-6">
                        <div className={`px-3 py-1 rounded text-xs font-black uppercase tracking-widest ${selectedEvent.type === 'LIVE' ? 'bg-[#ff2244]/20 text-[#ff2244]' : selectedEvent.type === 'UPCOMING' ? 'bg-[#39ff14]/20 text-[#39ff14]' : 'bg-gray-800 text-gray-400'}`}>
                            {selectedEvent.type}
                        </div>
                        <span className="text-gray-400 font-bold font-heading">{selectedEvent.date}</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-heading font-black text-white uppercase mb-8">{selectedEvent.title}</h2>
                    <p className="text-lg text-gray-300 mb-10 leading-relaxed border-l-4 border-[#00f5ff] pl-6 bg-[#00f5ff]/5 py-4">{selectedEvent.desc}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                        <div>
                            <h4 className="font-heading font-bold text-[#39ff14] uppercase tracking-widest mb-4 flex items-center gap-2"><Lock size={18} /> Rules of Engagement</h4>
                            <ul className="list-disc list-inside space-y-2 text-gray-400 text-sm">
                                {selectedEvent.rules.length > 0 ? selectedEvent.rules.map((r, i) => <li key={i}>{r}</li>) : <li>Standard community guidelines apply.</li>}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-heading font-bold text-[#00f5ff] uppercase tracking-widest mb-4 flex items-center gap-2"><Calendar size={18} /> Timeline</h4>
                            <p className="text-gray-400 text-sm font-mono bg-black/50 p-4 border border-white/10 rounded">{selectedEvent.timeline}</p>
                        </div>
                    </div>

                    {selectedEvent.type !== 'PAST' && (
                        <div className="flex justify-end pt-8 border-t border-white/10">
                            <Link to="/teams" className="bg-[#39ff14] text-black px-10 py-4 font-heading font-black tracking-widest uppercase rounded shadow-[0_0_20px_rgba(57,255,20,0.4)] hover:scale-105 hover:bg-white transition-all flex items-center gap-2">
                                Register &rarr; Teams <Users size={20} />
                            </Link>
                        </div>
                    )}
                </motion.div>
            )}
        </div>
    )
}

export const TeamsPage = () => (
    <div className="pt-32 px-6 md:px-12 pb-20 max-w-7xl mx-auto">
        <div className="mb-12">
            <span className="font-heading text-[#00f5ff] text-sm tracking-widest uppercase font-bold block mb-4">Tactical Units</span>
            <h2 className="text-5xl md:text-7xl font-heading font-black uppercase tracking-tighter text-white">Squad Command</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left: Create Team Form */}
            <div className="lg:col-span-1">
                <div className="glass p-8 sticky top-32 border-[#39ff14]/20 shadow-[0_0_20px_rgba(57,255,20,0.05)]">
                    <h3 className="font-heading font-black text-2xl uppercase text-[#39ff14] mb-8 border-b border-[#39ff14]/20 pb-4 flex items-center gap-3">
                        <PlusCircle /> Create Squad
                    </h3>
                    <form>
                        <div className="mb-6">
                            <label className="text-[10px] font-heading uppercase font-black text-gray-400 mb-2 block tracking-widest">Squad Designation</label>
                            <input type="text" className="w-full bg-[#020208] border border-white/10 rounded p-3 text-white focus:border-[#39ff14] focus:shadow-[0_0_10px_rgba(57,255,20,0.2)] outline-none" placeholder="e.g. VoidGate" />
                        </div>
                        <div className="mb-6">
                            <label className="text-[10px] font-heading uppercase font-black text-gray-400 mb-2 block tracking-widest">Target Operation (Event)</label>
                            <select className="w-full bg-[#020208] border border-white/10 rounded p-3 text-white focus:border-[#39ff14] focus:shadow-[0_0_10px_rgba(57,255,20,0.2)] outline-none">
                                <option>Cyber-Sentinel Hackathon</option>
                                <option>Cipher Siege CTF</option>
                            </select>
                        </div>
                        <div className="mb-8">
                            <label className="text-[10px] font-heading uppercase font-black text-gray-400 mb-2 block tracking-widest">Select Recruits (Max 4)</label>
                            <input type="text" className="w-full bg-[#020208] border border-white/10 rounded p-3 text-white focus:border-[#39ff14] focus:shadow-[0_0_10px_rgba(57,255,20,0.2)] outline-none" placeholder="@username" />
                        </div>
                        <button className="w-full bg-[#39ff14] text-black font-heading font-black uppercase tracking-widest py-4 rounded hover:bg-white shadow-[0_0_15px_rgba(57,255,20,0.3)] transition-all">
                            Initialize Squad
                        </button>
                    </form>
                </div>
            </div>

            {/* Right: Browse Teams */}
            <div className="lg:col-span-2 space-y-6">
                <h3 className="font-heading font-black text-xl uppercase text-white mb-6 tracking-widest">Active Squads</h3>
                {[
                    { name: "VoidGate", lead: "Archon", members: 4, open: true, event: "Cyber-Sentinel Hackathon", membersAvatars: ['AR', 'NX', '0X'] },
                    { name: "NeuralPulse", lead: "BitLord", members: 5, open: false, event: "Cipher Siege CTF", membersAvatars: ['BL', 'KX'] },
                    { name: "GhostProtocol", lead: "Mancer", members: 2, open: true, event: "Cyber-Sentinel Hackathon", membersAvatars: ['MC'] }
                ].map((team, i) => (
                    <div key={i} className="glass p-8 flex flex-col md:flex-row justify-between items-center gap-8 hover:border-[#00f5ff]/30 transition-all border-white/5">
                        <div className="flex-1 w-full">
                            <div className="flex justify-between items-center mb-4">
                                <div className="flex items-center gap-3">
                                    <Shield className={`w-8 h-8 ${team.open ? 'text-[#39ff14]' : 'text-[#ff2244]'}`} />
                                    <h4 className="text-2xl font-heading font-black uppercase text-white">{team.name}</h4>
                                </div>
                                <span className="text-[10px] font-black uppercase border border-gray-600 px-2 py-1 rounded text-gray-400">{team.event}</span>
                            </div>
                            <div className="flex items-center gap-6">
                                <span className="text-xs text-gray-500 uppercase font-bold tracking-widest">Leader: <span className="text-white">{team.lead}</span></span>
                                <div className="flex -space-x-3">
                                    {team.membersAvatars.map((av, idx) => (
                                        <div key={idx} className="w-8 h-8 rounded border border-black bg-[#00f5ff]/20 text-[#00f5ff] flex items-center justify-center text-[10px] font-black">{av}</div>
                                    ))}
                                    <div className="w-8 h-8 rounded border border-black bg-gray-800 text-gray-400 flex items-center justify-center text-[10px] font-black">{team.members}/5</div>
                                </div>
                            </div>
                        </div>
                        <button className={`w-full md:w-auto px-8 py-4 font-heading font-black uppercase tracking-widest rounded transition-all ${team.open ? 'bg-[#020208] border border-[#00f5ff] text-[#00f5ff] hover:bg-[#00f5ff] hover:text-black shadow-[inset_0_0_10px_rgba(0,245,255,0.2)]' : 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700'}`}>
                            {team.open ? 'Request to Join' : 'Squad Full'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    </div>
)

export const FeedPage = () => (
    <div className="pt-32 px-6 md:px-12 pb-20 max-w-7xl mx-auto">
        <div className="mb-12">
            <span className="font-heading text-[#00f5ff] text-sm tracking-widest uppercase font-bold block mb-4">Network Activity</span>
            <h2 className="text-5xl md:text-7xl font-heading font-black uppercase tracking-tighter text-white">Community Feed</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Left/Main Column: Composer & Feed */}
            <div className="lg:col-span-3 space-y-8">
                {/* Composer */}
                <div className="glass p-6 border-[#00f5ff]/20">
                    <div className="flex gap-4">
                        <div className="w-12 h-12 rounded bg-[#00f5ff]/20 flex items-center justify-center font-heading font-black text-[#00f5ff] shrink-0">AR</div>
                        <div className="flex-1">
                            <textarea
                                placeholder="Broadcast updates, project repos, or start a discussion..."
                                className="w-full bg-black/50 border border-white/10 rounded p-4 text-sm font-sans text-white outline-none focus:border-[#00f5ff] min-h-[100px] mb-4 shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]"
                            />
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <div className="flex gap-2">
                                    {['#AI', '#Cybersecurity', '#Project', '#Idea'].map(tag => (
                                        <button key={tag} className="px-3 py-1 bg-[#020208] border border-gray-700 rounded text-xs text-gray-400 hover:border-[#00f5ff] hover:text-[#00f5ff] transition-colors">{tag}</button>
                                    ))}
                                </div>
                                <button className="bg-[#00f5ff] text-black px-6 py-2 rounded font-heading font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-white shadow-[0_0_15px_rgba(0,245,255,0.4)] transition-all">
                                    Broadcast <Send size={14} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Feed Cards */}
                {[
                    { author: "CyberMancer", role: "Core Member", time: "2h ago", avatar: "CM", tags: ["#Project", "#Cybersecurity"], content: "Just finalized the packet inspection module for the Cipher Siege CTF. Code is heavily optimized in Rust. Check out the repo if you want to contribute!", likes: 12, comments: 4, isHot: false },
                    { author: "NeuralGhost", role: "Squad Lead", time: "5h ago", avatar: "NG", tags: ["#AI", "#Idea"], content: "Is anyone researching defensive prompting? We found a new vector that bypasses standard sanitization pipelines. Dropping a whitepaper link soon.", likes: 45, comments: 18, isHot: true }
                ].map((post, i) => (
                    <div key={i} className="glass p-8 border-white/5 relative">
                        {post.isHot && <div className="absolute top-0 right-0 bg-[#ff2244] text-white text-[10px] font-black uppercase px-3 py-1 rounded-bl-lg shadow-[0_0_10px_rgba(255,34,68,0.8)]"><AlertTriangle size={12} className="inline mr-1" /> Trending</div>}
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded bg-gray-800 border border-gray-600 flex items-center justify-center font-heading font-black text-white">{post.avatar}</div>
                                <div>
                                    <div className="font-heading font-bold text-white uppercase">{post.author}</div>
                                    <div className="text-[10px] font-bold text-[#39ff14] uppercase tracking-widest">{post.role} <span className="text-gray-600">//</span> {post.time}</div>
                                </div>
                            </div>
                        </div>
                        <p className="text-gray-300 font-sans leading-relaxed mb-6">{post.content}</p>
                        <div className="flex gap-2 mb-6">
                            {post.tags.map(t => <span key={t} className="text-xs font-bold text-[#00f5ff]">{t}</span>)}
                        </div>
                        <div className="flex gap-8 border-t border-white/10 pt-6">
                            <button className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-[#ff2244] transition-colors group">
                                <Heart size={16} className="group-hover:fill-[#ff2244]" /> {post.likes}
                            </button>
                            <button className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-[#00f5ff] transition-colors">
                                <MessageSquare size={16} /> {post.comments} Responses
                            </button>
                            <button className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-white transition-colors ml-auto">
                                <Share2 size={16} /> Share
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Right Sidebar: Trending */}
            <div className="hidden lg:block space-y-6">
                <div className="glass p-6 border-[#ff2244]/20">
                    <h3 className="font-heading font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2 border-b border-white/10 pb-4">
                        <Monitor size={16} className="text-[#ff2244]" /> Sub-Networks
                    </h3>
                    <div className="space-y-4">
                        {[
                            { name: "Defensive AI", posts: "245" },
                            { name: "Binary Exploitation", posts: "180" },
                            { name: "Cloud Sec", posts: "95" },
                            { name: "LLM Red Teaming", posts: "420" }
                        ].map(topic => (
                            <div key={topic.name} className="flex justify-between items-center cursor-pointer group">
                                <div className="text-sm font-bold text-gray-400 group-hover:text-[#00f5ff] transition-colors flex items-center gap-1"><Hash size={12} /> {topic.name}</div>
                                <div className="text-[10px] bg-[#ff2244]/10 text-[#ff2244] px-2 py-1 rounded font-bold">{topic.posts}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
)

export const LeaderboardPage = () => (
    <div className="pt-32 px-6 md:px-12 pb-20 max-w-7xl mx-auto">
        <div className="mb-12">
            <span className="font-heading text-[#00f5ff] text-sm tracking-widest uppercase font-bold block mb-4">Operator Rankings</span>
            <h2 className="text-5xl md:text-7xl font-heading font-black uppercase tracking-tighter text-white">Global Elite</h2>
        </div>

        <div className="glass overflow-x-auto border-[#00f5ff]/20">
            <table className="w-full text-left border-collapse min-w-[800px]">
                <thead className="bg-[#020208] border-b-2 border-[#00f5ff]/30">
                    <tr className="uppercase text-[10px] font-heading font-black tracking-widest text-[#00f5ff]">
                        <th className="p-6">Rank</th>
                        <th className="p-6">Operator</th>
                        <th className="p-6">Specialization</th>
                        <th className="p-6 text-center">Badges</th>
                        <th className="p-6 text-center">Operations joined</th>
                        <th className="p-6 text-right">XP Points</th>
                    </tr>
                </thead>
                <tbody className="font-sans">
                    {[
                        { name: "0xNeo", spec: "NEURAL_EXP", badges: 12, events: 15, xp: "24,500", rank: 1, diff: 'up' },
                        { name: "CyberMancer", spec: "KERN_HARD", badges: 8, events: 12, xp: "18,200", rank: 2, diff: 'up' },
                        { name: "NeuralGhost", spec: "LLM_ADVERS", badges: 6, events: 10, xp: "15,400", rank: 3, diff: 'down' },
                        { name: "Alex R.", spec: "CLOUD_SEC", badges: 5, events: 8, xp: "12,100", rank: 4, diff: 'up' },
                        { name: "BitLord", spec: "MALWARE_REV", badges: 4, events: 6, xp: "9,800", rank: 5, diff: 'none' }
                    ].map((row, idx) => (
                        <tr key={row.name} className={`border-b border-white/5 transition-colors hover:bg-white/5 group ${idx < 3 ? 'bg-gradient-to-r from-[#00f5ff]/10 to-transparent border-l-4 border-l-[#00f5ff]' : ''}`}>
                            <td className="p-6">
                                <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded flex items-center justify-center font-heading font-black text-xs shadow-[inset_0_0_10px_rgba(255,255,255,0.1)] ${idx === 0 ? 'bg-[#39ff14]/20 text-[#39ff14] border border-[#39ff14]/50' : idx === 1 ? 'bg-[#00f5ff]/20 text-[#00f5ff] border border-[#00f5ff]/50' : idx === 2 ? 'bg-[#ff2244]/20 text-[#ff2244] border border-[#ff2244]/50' : 'bg-gray-800 text-white'}`}>#{row.rank}</div>
                                    <div className="flex flex-col items-center">
                                        {row.diff === 'up' && <ArrowUp size={12} className="text-[#39ff14] animate-bounce" />}
                                        {row.diff === 'down' && <ArrowDown size={12} className="text-[#ff2244]" />}
                                        {row.diff === 'none' && <div className="w-2 h-[2px] bg-gray-600"></div>}
                                    </div>
                                </div>
                            </td>
                            <td className="p-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-[10px] font-bold text-gray-400">{row.name.substring(0, 2).toUpperCase()}</div>
                                    <span className="font-bold text-white text-lg group-hover:text-[#00f5ff] transition-colors">{row.name}</span>
                                </div>
                            </td>
                            <td className="p-6 text-xs text-gray-400 font-mono bg-black/50 border border-white/5 inline-block mt-4">{row.spec}</td>
                            <td className="p-6 text-center">
                                <div className="flex justify-center gap-1">
                                    <Trophy size={16} className={idx === 0 ? "text-[#eab308]" : "text-gray-500"} />
                                    <Shield size={16} className="text-[#00f5ff]" />
                                    <Zap size={16} className="text-[#39ff14]" />
                                    <span className="text-xs text-gray-400 ml-2">+{row.badges}</span>
                                </div>
                            </td>
                            <td className="p-6 text-center font-bold text-gray-400">{row.events}</td>
                            <td className="p-6 font-heading font-black text-[#00f5ff] text-right text-xl tracking-wider">{row.xp}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
)

export const GalleryPage = () => {
    const [selectedImg, setSelectedImg] = useState(null)
    const images = [
        { id: 1, src: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b", cap: "Cyber-Sentinel Hackathon Finals", event: "Hackathon" },
        { id: 2, src: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e", cap: "Finance Protocol Analysis", event: "Workshop" },
        { id: 3, src: "https://images.unsplash.com/photo-1510511459019-5efa31f50a41", cap: "Team VoidGate collaborating", event: "CTF" },
        { id: 4, src: "https://images.unsplash.com/photo-1629654297299-c8506221ca97", cap: "Prompt Injection Demo", event: "Workshop" },
        { id: 5, src: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7", cap: "Hardware Hacking Village", event: "Conference" },
    ]

    return (
        <div className="pt-32 px-6 md:px-12 pb-20 max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <span className="font-heading text-[#00f5ff] text-sm tracking-widest uppercase font-bold block mb-4">Memory Banks</span>
                    <h2 className="text-5xl md:text-7xl font-heading font-black uppercase tracking-tighter text-white">Visual Archives</h2>
                </div>
                <button className="bg-[#020208] border border-[#00f5ff] text-[#00f5ff] hover:bg-[#00f5ff] hover:text-black py-2 px-6 rounded font-heading text-sm font-black uppercase tracking-widest transition-all flex items-center gap-2">
                    <Upload size={16} /> Upload Link
                </button>
            </div>

            {/* Masonry Grid Simulation */}
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                {images.map(img => (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        key={img.id}
                        className="relative break-inside-avoid rounded-xl overflow-hidden group cursor-pointer border border-white/5 hover:border-[#00f5ff]/50 transition-all"
                        onClick={() => setSelectedImg(img)}
                    >
                        <img src={img.src} alt={img.cap} className="w-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                            <span className="text-[#39ff14] text-[10px] font-heading font-black uppercase tracking-widest mb-1">{img.event}</span>
                            <p className="text-white font-bold text-lg leading-tight">{img.cap}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImg && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-[#020208]/95 backdrop-blur-xl flex items-center justify-center p-6"
                        onClick={() => setSelectedImg(null)}
                    >
                        <button className="absolute top-8 right-8 text-gray-400 hover:text-white bg-black/50 p-2 rounded-full"><X size={32} /></button>
                        <div className="max-w-5xl w-full text-center" onClick={e => e.stopPropagation()}>
                            <img src={selectedImg.src} alt={selectedImg.cap} className="w-full max-h-[75vh] object-contain rounded-xl border border-[#00f5ff]/30 shadow-[0_0_50px_rgba(0,245,255,0.2)]" />
                            <div className="mt-8">
                                <span className="inline-block px-3 py-1 bg-[#39ff14]/20 border border-[#39ff14]/50 text-[#39ff14] text-xs font-heading font-black uppercase tracking-widest rounded mb-3">{selectedImg.event}</span>
                                <h3 className="text-2xl font-bold text-white tracking-wide">{selectedImg.cap}</h3>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
