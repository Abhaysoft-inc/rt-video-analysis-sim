import React from 'react'
import VideoForm from '../components/VideoForm'
import { motion } from 'framer-motion'

const LandingPage = () => {
    return (
        <motion.div
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="absolute top-0 z-[-2] min-h-screen min-w-full bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.4),rgba(255,255,255,0))] flex flex-col items-center justify-center p-4 overflow-hidden"
        >
            <h1 className="text-5xl md:text-7xl font-extrabold text-white text-center mb-4 tracking-tight">
                <span className="text-blue-500">Every Hit</span>, Analysed.
            </h1>
            <p className="text-neutral-400 text-lg md:text-lg text-center mb-8 max-w-2xl mt-2">
                Upload your gameplay and let our AI break down your mechanics, segment your rounds, and generate actionable insights in seconds.
            </p>
            <div className="mt-10 w-full">

                <VideoForm />
            </div>
        </motion.div>
    )
}

export default LandingPage