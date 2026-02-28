import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Intro({ onComplete }) {
    const [percent, setPercent] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setPercent(prev => {
                if (prev >= 100) {
                    clearInterval(interval)
                    setTimeout(onComplete, 500)
                    return 100
                }
                return prev + Math.floor(Math.random() * 5) + 1
            })
        }, 50)
        return () => clearInterval(interval)
    }, [onComplete])

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="intro-overlay"
        >
            <div className="scanline" />
            <div className="flex flex-col items-center gap-6 z-10">
                <div className="mono text-accent-cyan text-sm tracking-[0.5em] mb-4">
                    Establishing Secure Connection
                </div>
                <div className="w-64 h-[2px] bg-white/5 relative overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percent}%` }}
                        className="h-full bg-accent-cyan shadow-[0_0_15px_#00f5ff]"
                    />
                </div>
                <div className="mono text-[10px] text-accent-cyan opacity-80">
                    {percent}% DECRYPTED // BYPASSING FIREWALL
                </div>
            </div>

            {/* Background patterns */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="h-full w-full" style={{
                    backgroundImage: 'radial-gradient(var(--accent-cyan) 1px, transparent 0)',
                    backgroundSize: '40px 40px'
                }} />
            </div>
        </motion.div>
    )
}
