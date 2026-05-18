import { FaChevronRight, FaSpinner, FaExclamationCircle } from 'react-icons/fa'
import { useVideoForm } from '../hooks/useVideoForm'
import DropZone from './DropZone'

const VideoForm = () => {
    const {
        url,
        handleUrlChange,
        file,
        isLoading,
        error,
        handleFileSelect,
        handleSubmit
    } = useVideoForm();

    return (
        <div className="w-full max-w-2xl mx-auto flex flex-col gap-4">

            {/* Error Popup (Top Left) */}
            {error && (
                <div className="fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-3 text-red-400 bg-[#1a1a1a] border border-red-500/20 rounded-md text-sm shadow-xl animate-fade-in">
                    <FaExclamationCircle className="flex-shrink-0" />
                    <span>{error}</span>
                </div>
            )}

            {/* URL Form */}
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                    type="url"
                    placeholder="Paste Video URL"
                    value={url}
                    onChange={(e) => handleUrlChange(e.target.value)}
                    disabled={isLoading}
                    className="flex-1 bg-white/5 border border-white/10 text-white min-w-0 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-neutral-500 font-medium text-sm backdrop-blur-sm disabled:opacity-50"
                />
                <button
                    type="submit"
                    disabled={(!url && !file) || isLoading}
                    className={`font-semibold px-6 py-3 rounded-md relative transition-all duration-300 whitespace-nowrap sm:min-w-40 flex items-center justify-center ${(!url && !file) ? 'bg-[#1a1a1a] text-neutral-600 cursor-not-allowed border border-neutral-800' : 'bg-[#232323] hover:bg-[#333333] text-white disabled:opacity-80 disabled:cursor-not-allowed'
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
            <DropZone
                file={file}
                isLoading={isLoading}
                onFileSelect={handleFileSelect}
            />

        </div>
    )
}

export default VideoForm