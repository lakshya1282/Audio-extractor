'use client';

import React, { useState, useRef, useEffect } from 'react';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import { Settings, Play, Download, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface ConverterProps {
  file: File | null;
}

const FORMATS = [
  { id: 'mp3', label: 'MP3', ext: 'mp3', cmd: ['-vn', '-acodec', 'libmp3lame'] },
  { id: 'wav', label: 'WAV', ext: 'wav', cmd: ['-vn', '-acodec', 'pcm_s16le'] },
  { id: 'aac', label: 'AAC', ext: 'aac', cmd: ['-vn', '-acodec', 'aac'] },
  { id: 'flac', label: 'FLAC', ext: 'flac', cmd: ['-vn', '-acodec', 'flac'] },
];

export function Converter({ file }: ConverterProps) {
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [converting, setConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [selectedFormat, setSelectedFormat] = useState(FORMATS[0]);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const ffmpegRef = useRef<FFmpeg | null>(null);

  const loadFFmpeg = async () => {
    setLoading(true);
    try {
      const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd';
      const ffmpeg = ffmpegRef.current ?? new FFmpeg();
      ffmpegRef.current = ffmpeg;
      
      ffmpeg.on('log', ({ message }) => {
        console.log(message);
      });

      ffmpeg.on('progress', ({ progress }) => {
        setProgress(Math.round(progress * 100));
      });

      await ffmpeg.load({
        coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
        wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
      });
      
      setLoaded(true);
    } catch (err) {
      console.error(err);
      setError('Failed to load FFmpeg. Please check your browser compatibility.');
    } finally {
      setLoading(false);
    }
  };

  const convert = async () => {
    if (!file || !loaded) return;
    
    setConverting(true);
    setProgress(0);
    setOutputUrl(null);
    setError(null);

    try {
      const ffmpeg = ffmpegRef.current;
      if (!ffmpeg) {
        setError('FFmpeg is not initialized yet. Please load the engine first.');
        return;
      }
      const inputName = 'input_video';
      const outputName = `output.${selectedFormat.ext}`;

      await ffmpeg.writeFile(inputName, await fetchFile(file));
      
      await ffmpeg.exec([
        '-i', inputName,
        ...selectedFormat.cmd,
        outputName
      ]);

      const data = await ffmpeg.readFile(outputName);
      const outputBytes =
        typeof data === 'string' ? new TextEncoder().encode(data) : Uint8Array.from(data);
      const blob = new Blob([outputBytes], { type: `audio/${selectedFormat.ext}` });
      const url = URL.createObjectURL(blob);
      setOutputUrl(url);
    } catch (err) {
      console.error(err);
      setError('An error occurred during conversion.');
    } finally {
      setConverting(false);
    }
  };

  if (!file) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto mt-8 space-y-6"
    >
      <div className="glass-card rounded-3xl p-8 space-y-8">
        {/* Format Selection */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-foreground/60">
            <Settings className="w-4 h-4" />
            <span className="text-sm font-medium uppercase tracking-wider">Output Format</span>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {FORMATS.map((format) => (
              <button
                key={format.id}
                onClick={() => setSelectedFormat(format)}
                disabled={converting}
                className={`
                  px-4 py-3 rounded-2xl border transition-all
                  ${selectedFormat.id === format.id 
                    ? 'border-primary bg-primary/10 text-primary' 
                    : 'border-white/5 bg-white/5 hover:bg-white/10 text-foreground/60'}
                `}
              >
                {format.label}
              </button>
            ))}
          </div>
        </div>

        {/* Action Button */}
        {!loaded ? (
          <button
            onClick={loadFFmpeg}
            disabled={loading}
            className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5 fill-current" />}
            {loading ? 'Initializing Engine...' : 'Load Engine & Start'}
          </button>
        ) : (
          <div className="space-y-6">
            {!outputUrl && (
              <button
                onClick={convert}
                disabled={converting}
                className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {converting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5 fill-current" />}
                {converting ? `Processing (${progress}%)` : 'Extract Audio'}
              </button>
            )}

            {converting && (
              <div className="space-y-2">
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-primary" 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-center text-sm text-foreground/40 font-medium">
                  Extracting audio... {progress}%
                </p>
              </div>
            )}

            {outputUrl && (
              <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-emerald-400">
                  <CheckCircle2 className="w-6 h-6" />
                  <span className="font-semibold text-lg text-white">Extraction Complete!</span>
                </div>
                <a
                  href={outputUrl}
                  download={`audio-extracted.${selectedFormat.ext}`}
                  className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/20"
                >
                  <Download className="w-5 h-5" />
                  Download {selectedFormat.label}
                </a>
              </div>
            )}
          </div>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
