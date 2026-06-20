'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  HiOutlineCommandLine,
  HiOutlineArrowRight,
} from 'react-icons/hi2';

export default function Hero() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'cmd', text: 'ssh vve@ctf.arena' },
    { type: 'info', text: 'Connected to CTF Arena v4.2' },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleCommand = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const cmd = input.trim().toLowerCase();
      if (!cmd) return;

      setInput('');
      setHistory(prev => [...prev, { type: 'cmd', text: input }]);
      
      const pushLine = (line: { type: string, text: string }, delay: number) => {
        setTimeout(() => {
          setHistory(prev => [...prev, line]);
        }, delay);
      };
      
      if (cmd === 'clear') {
        setHistory([]);
      } else if (cmd === 'help') {
        pushLine({ type: 'info', text: 'Available commands: whoami, ls, cat flag.txt, nmap, date, neofetch, hack, matrix, clear' }, 0);
      } else if (cmd === 'whoami') {
        pushLine({ type: 'info', text: 'guest_hacker' }, 0);
      } else if (cmd.startsWith('sudo ')) {
        const attempt = cmd.substring(5);
        pushLine({ type: 'error', text: `bash: ${attempt}: permission denied. This incident will be reported.` }, 0);
      } else if (cmd === 'neofetch') {
        const ascii = [
          ' //   //  V     V  E E E E',
          '//   //   V     V  E      ',
          '//   //    V   V   E E E  ',
          '//   //     V V    E      ',
          '//   //      V     E E E E'
        ];
        const info = [
          'OS: CTF Arena OS v4.2',
          'Host: VVE Mainframe',
          'Kernel: 5.15.0-69-generic',
          'Shell: bash 5.1.16',
          'Rank: Elite Cyber Unit'
        ];
        ascii.forEach((art, i) => {
          pushLine({ type: 'success', text: `${art}   ${info[i]}` }, i * 150);
        });
      } else if (cmd === 'hack') {
        pushLine({ type: 'info', text: 'Initializing bypass sequence...' }, 200);
        pushLine({ type: 'info', text: 'Cracking encryption keys (AES-256)...' }, 800);
        pushLine({ type: 'info', text: 'Bypassing firewall...' }, 1400);
        pushLine({ type: 'success', text: 'Root access granted! Welcome to the mainframe.' }, 2200);
      } else if (cmd === 'matrix') {
        pushLine({ type: 'success', text: 'Wake up, neo...' }, 800);
        pushLine({ type: 'success', text: 'The Matrix has you...' }, 2500);
        pushLine({ type: 'success', text: 'Follow the white rabbit.' }, 4500);
      } else if (cmd.startsWith('nmap')) {
        pushLine({ type: 'info', text: 'Starting Nmap 7.93...' }, 0);
        pushLine({ type: 'success', text: 'Discovered open port 22/tcp' }, 600);
        pushLine({ type: 'success', text: 'Discovered open port 80/tcp' }, 900);
        pushLine({ type: 'success', text: 'Discovered open port 31337/tcp on ctf.arena' }, 1500);
        pushLine({ type: 'info', text: 'Nmap done: 1 IP address scanned in 1.42 seconds' }, 2000);
      } else if (cmd === 'date') {
        pushLine({ type: 'info', text: new Date().toString() }, 0);
      } else if (cmd === 'ls') {
        pushLine({ type: 'info', text: 'flag.txt  readme.md  .ssh' }, 0);
      } else if (cmd === 'cat flag.txt' || cmd === 'cat /flag.txt') {
        pushLine({ type: 'success', text: 'VVE{w3lc0m3_t0_th3_t34m_h4ck3r}' }, 0);
      } else if (cmd === 'cat readme.md') {
        pushLine({ type: 'info', text: 'We are VENI_VIDI_EXPLOIT. Reach out to join us.' }, 0);
      } else {
        pushLine({ type: 'error', text: `bash: ${cmd}: command not found` }, 0);
      }
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-28 pb-16 px-6"
    >
      {/* Background Grid Pattern */}
      <div
        className="absolute inset-0 opacity-50 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--color-border) 1px, transparent 1px),
            linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Gradient Orbs */}
      <div
        className="float-animation absolute top-[10%] right-[15%] w-[400px] h-[400px] rounded-full blur-[60px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)',
        }}
      />
      <div
        className="float-animation absolute bottom-[15%] left-[10%] w-[350px] h-[350px] rounded-full blur-[50px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.10) 0%, transparent 70%)',
          animationDelay: '-3s',
        }}
      />

      <div className="relative z-10 w-full max-w-4xl text-center flex flex-col items-center gap-8">
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="tag">
            <HiOutlineCommandLine className="w-3.5 h-3.5" />
            Capture The Flag Team
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[clamp(2.75rem,7vw,5rem)] leading-[1.05] font-extrabold tracking-tight group"
        >
          <span className="inline-block transition-transform duration-200 group-hover:-translate-y-1 group-hover:text-accent">We Break Systems</span><br />
          <span className="gradient-text inline-block transition-transform duration-200 group-hover:translate-x-2">To Build Them Better</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[clamp(1rem,2vw,1.25rem)] text-muted max-w-2xl leading-relaxed"
        >
          VENI_VIDI_EXPLOIT is a competitive cybersecurity team specializing in reverse
          engineering, cryptography, web exploitation, and binary analysis.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a href="#achievements" className="btn-primary">
            Our Achievements
            <HiOutlineArrowRight className="w-5 h-5" />
          </a>
          <a href="#about" className="btn-outline">
            Learn More
          </a>
        </motion.div>

        {/* Terminal Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="glass-card mt-4 p-5 md:p-6 w-full max-w-2xl text-left cursor-text"
          onClick={() => inputRef.current?.focus()}
        >
          <div className="flex gap-1.5 mb-3">
            <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
            <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
            <span className="w-3 h-3 rounded-full bg-[#10B981]" />
          </div>
          <code className="font-[family-name:var(--font-mono)] text-sm leading-relaxed flex flex-col gap-1">
            {history.map((line, i) => (
              <div key={i} className={`whitespace-pre-wrap ${
                line.type === 'cmd' ? 'text-foreground' : 
                line.type === 'error' ? 'text-[#EF4444]' : 
                line.type === 'success' ? 'text-accent font-bold' : 'text-muted'
              }`}>
                {line.type === 'cmd' && <><span className="text-accent shrink-0">vve@ctf</span><span className="shrink-0">:~$ </span></>}
                {line.text}
              </div>
            ))}
            <div className="flex items-center">
              <span className="text-accent shrink-0">vve@ctf</span><span className="shrink-0">:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleCommand}
                className="bg-transparent border-none outline-none text-foreground ml-2 w-full flex-1 placeholder:text-muted/50"
                autoComplete="off"
                spellCheck="false"
                placeholder="Type 'help'..."
              />
            </div>
          </code>
        </motion.div>
      </div>
    </section>
  );
}
