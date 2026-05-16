import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'

const steps = [
    { id: 1, name: 'Upload Complete' },
    { id: 2, name: 'Processing Media' },
    { id: 3, name: 'Analyzing Mechanics' },
    { id: 4, name: 'Generating Report' }
]

const AnalysisPage = () => {
    // Extract the 'id' parameter from the URL (/analysis/:id)
    const { id } = useParams<{ id: string }>()
    const [currentStep, setCurrentStep] = useState(2) // Mocking step 2 as active

    // Optional: Mock progression for visual testing
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentStep(prev => (prev < 4 ? prev + 1 : prev))
        }, 3000)
        return () => clearInterval(timer)
    }, [])

    return (
        <motion.div
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="min-h-screen min-w-full absolute top-0 z-[-2] bg-neutral-950 text-white pt-24 px-6 flex flex-col items-center overflow-hidden"
        >
            <div className="text-center mb-16">
                <h1 className="text-3xl font-bold mb-4">Analysis in Progress</h1>
                <p className="text-neutral-400">Processing ID: <span className="text-emerald-500 font-mono">{id}</span></p>
            </div>

            {/* Stepper component */}
            <div className="w-full max-w-3xl">
                <div className="flex items-center justify-between">
                    {steps.map((step, index) => (
                        <div key={step.id} className="flex flex-col items-center relative w-full">
                            {/* Connecting Line */}
                            {index !== steps.length - 1 && (
                                <div className="absolute top-4 left-1/2 w-full h-0.5 bg-neutral-800">
                                    <motion.div
                                        className="h-full bg-emerald-500"
                                        initial={{ width: '0%' }}
                                        animate={{ width: step.id < currentStep ? '100%' : '0%' }}
                                        transition={{ duration: 0.5, ease: 'easeInOut' }}
                                    />
                                </div>
                            )}

                            {/* Step Circle */}
                            <motion.div
                                className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors duration-300 ${step.id < currentStep ? 'bg-emerald-500 border-emerald-500 text-neutral-950' :
                                        step.id === currentStep ? 'bg-neutral-950 border-emerald-500 text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.4)]' :
                                            'bg-neutral-950 border-neutral-700 text-neutral-500'
                                    }'
                                }`}
                                animate={step.id === currentStep ? { scale: [1, 1.1, 1] } : {}}
                                transition={{ repeat: Infinity, duration: 2 }}
                            >
                                {step.id < currentStep ? (
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                ) : (
                                    <span className="text-sm font-semibold">{step.id}</span>
                                )}
                            </motion.div>

                            {/* Step Label */}
                            <div className={`mt-4 text-sm font-medium transition-colors duration-300 ${step.id <= currentStep ? 'text-neutral-200' : 'text-neutral-500'
                                }`}>
                                {step.name}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    )
}

export default AnalysisPage