'use client';

import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { FileDropzone } from '@/components/FileDropzone';
import { Converter } from '@/components/Converter';
import { Music, Zap, Shield, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-600/10 rounded-full blur-[120px] animate-pulse delay-700" />
      
      <Header />

      <div className="pt-32 pb-20 px-6 max-w-6xl mx-auto relative z-10">
        {/* Hero Section */}
        <div className="text-center space-y-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-semibold mb-4"
          >
            <Zap className="w-4 h-4 fill-current" />
            <span>Browser-Based Processing</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl sm:text-7xl font-black tracking-tight leading-[1.1]"
          >
            Extract Audio <br />
            <span className="text-gradient">From Any Video.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg sm:text-xl text-foreground/60 max-w-2xl mx-auto"
          >
            A premium, privacy-first tool to convert videos to high-quality audio formats. 
            No uploads, no servers, just pure speed.
          </motion.p>
        </div>

        {/* Converter Section */}
        <section className="space-y-8">
          <FileDropzone 
            selectedFile={selectedFile} 
            onFileSelect={setSelectedFile}
            onClear={() => setSelectedFile(null)}
          />
          
          <Converter file={selectedFile} />
        </section>

        {/* Features Grid */}
        <section id="features" className="mt-32 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            {
              icon: <Shield className="w-6 h-6 text-primary" />,
              title: "Privacy First",
              desc: "Files never leave your device. All processing happens in your browser."
            },
            {
              icon: <Music className="w-6 h-6 text-primary" />,
              title: "High Quality",
              desc: "Extract lossless audio or high-bitrate MP3s with ease."
            },
            {
              icon: <Smartphone className="w-6 h-6 text-primary" />,
              title: "Mobile Ready",
              desc: "Fully responsive interface designed for both desktop and mobile."
            }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card rounded-2xl p-6 space-y-4"
            >
              <div className="p-3 bg-white/5 rounded-xl w-fit">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="text-foreground/60 leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-6xl mx-auto text-center space-y-4">
          <div className="flex items-center justify-center gap-2 font-bold text-lg">
            <div className="bg-primary p-1.5 rounded-lg">
              <Music className="w-4 h-4 text-white" />
            </div>
            <span>AudioExtract</span>
          </div>
          <p className="text-foreground/40 text-sm">
            © 2024 AudioExtract. Built with Next.js and FFmpeg.wasm
          </p>
        </div>
      </footer>
    </main>
  );
}
