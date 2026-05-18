import React, { useState, useRef } from 'react';
import { FaCloudUploadAlt, FaFileVideo } from 'react-icons/fa';

interface DropZoneProps {
    file: File | null;
    isLoading: boolean;
    onFileSelect: (file: File) => void;
}

const DropZone: React.FC<DropZoneProps> = ({ file, isLoading, onFileSelect }) => {
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            onFileSelect(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            onFileSelect(e.target.files[0]);
        }
    };

    return (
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
    );
};

export default DropZone;