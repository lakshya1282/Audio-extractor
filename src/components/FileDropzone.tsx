'use client';

import React, { useState, useRef } from 'react';
import { Upload, FileVideo, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FileDropzoneProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  onClear: () => void;
}

export function FileDropzone({ onFileSelect, selectedFile, onClear }: FileDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('video/')) {
      onFileSelect(file);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {!selectedFile ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className={`
              relative group cursor-pointer
              aspect-video sm:aspect-[21/9] rounded-3xl
              flex flex-col items-center justify-center gap-4
              border-2 border-dashed transition-all duration-300
              ${isDragging 
                ? 'border-primary bg-primary/10 scale-[0.98]' 
                : 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20'}
            `}
          >
            <input
              ref={inputRef}
              type="file"
              accept="video/*"
              className="hidden"
              onChange={handleChange}
            />
            
            <div className="p-4 rounded-2xl bg-white/5 group-hover:scale-110 transition-transform duration-300">
              <Upload className={`w-8 h-8 ${isDragging ? 'text-primary' : 'text-white/40'}`} />
            </div>
            
            <div className="text-center">
              <p className="text-lg font-semibold">Drop your video here</p>
              <p className="text-sm text-foreground/40">or click to browse from device</p>
            </div>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-[10px] uppercase tracking-wider text-white/30">
              MP4, MOV, WEBM, AVI
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="selected"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-3xl p-6 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 overflow-hidden">
              <div className="p-3 rounded-2xl bg-primary/20 text-primary shrink-0">
                <FileVideo className="w-6 h-6" />
              </div>
              <div className="overflow-hidden">
                <p className="font-semibold truncate">{selectedFile.name}</p>
                <p className="text-xs text-foreground/40">
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • Video File
                </p>
              </div>
            </div>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClear();
              }}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-foreground/60 hover:text-foreground transition-all shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
