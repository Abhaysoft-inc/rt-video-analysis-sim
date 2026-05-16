import React, { useState, useRef } from 'react'
import { FaChevronRight, FaCloudUploadAlt, FaFileVideo, FaSpinner } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

const VideoForm = () => {
    const [url, setUrl] = useState('')
    const [file, setFile] = useState<File | null>(null)
    const [isDragging, setIsDragging] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)
    const navigate = useNavigate()

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(true)
    }

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            setFile(e.dataTransfer.files[0])
            setUrl('')
        }
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0])
            setUrl('')
        }
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (!file && !url) return

        setIsLoading(true)

        // TODO: Replace this timeout with your actual FastAPI backend call
        // const response = await fetch('/api/analyses', { ... })
        // const data = await response.json()
        // navigate(`/analysis/${data.analysis_id}`)

        setTimeout(() => {
            const mockId = Math.random().toString(36).substring(2, 10)
            navigate(`/analysis/${mockId}`)
        }, 1000)
    }

    return (
        <div className="w-full max-w-2xl mx-auto flex flex-col gap-4">


            {/* URL Form */}
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                    type="url"
                    placeholder="Paste Video URL"
                    value={url}
                    onChange={(e) => {
                        setUrl(e.target.value)
                        setFile(null)
                    }}
                    disabled={isLoading}
                    className="flex-1 bg-white/5 border border-white/10 text-white min-w-0 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-neutral-500 font-medium text-sm shadow-inner backdrop-blur-sm disabled:opacity-50"
                />
                <button
                    type="submit"
                    disabled={(!url && !file) || isLoading}
                    className={`font-semibold px-6 py-3 rounded-md relative transition-all duration-300 whitespace-nowrap sm:min-w-[160px] flex items-center justify-center ${(!url && !file) ? 'bg-[#1a1a1a] text-neutral-600 cursor-not-allowed border border-neutral-800' : 'bg-[#232323] hover:bg-[#333333] text-white shadow-lg disabled:opacity-80 disabled:cursor-not-allowed'
                        }`}
                >
                    <span className="tracking-widest uppercase text-sm">
                        {isLoading ? 'Processing...' : 'Analyze'}
                    </span>
                    {isLoading ? (
                        <FaSpinner className="ml-3 text-xs animate-spin text-blue-500" />
                    ) : (
                        <FaChevronRight className={`ml-3 text-xs ${(!url && !file) ? 'text-neutral-600' : 'text-blue-500'}`} />
                    )}
                </button>
            </form>

            {/* Divider */}
            <div className={`flex items-center gap-3 w-full opacity-60 transition-opacity ${isLoading ? 'opacity-30' : ''}`}>
                <div className="h-px bg-neutral-800 flex-1"></div>
                <span className="text-neutral-500 text-xs font-bold uppercase tracking-widest">OR</span>
                <div className="h-px bg-neutral-800 flex-1"></div>
            </div>

            {/* Drag & Drop Zone */}
            <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => !isLoading && fileInputRef.current?.click()}
                className={`relative w-full border border-dashed rounded-md p-6 flex flex-col items-center justify-center transition-all duration-300 ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${isDragging ? 'border-emerald-500 bg-emerald-500/5' : 'border-neutral-700 hover:border-neutral-500 bg-[#1a1a1a]/50'
                    }`}
            >
                <input
                    type="file"
                    accept="video/*"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    disabled={isLoading}
                />

                {file ? (
                    <div className="flex items-center gap-3">
                        <FaFileVideo className="text-xl text-emerald-500" />
                        <p className="text-emerald-400 font-medium text-sm truncate max-w-50">{file.name}</p>
                    </div>
                ) : (
                    <div className="flex items-center gap-3 text-neutral-400">
                        <FaCloudUploadAlt className="text-xl" />
                        <p className="text-sm">Drop video or click to upload</p>
                    </div>
                )}
            </div>


        </div>
    )
}

export default VideoForm