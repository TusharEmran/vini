'use client';

import { motion } from 'framer-motion';
import { HiOutlineTrophy, HiOutlineFlag } from 'react-icons/hi2';

const achievements = [
  {
    rank: '1st',
    event: 'CyberHack National CTF 2024',
    category: 'Overall',
    flag: 'Solved 42/45 challenges',
  },
  {
    rank: '3rd',
    event: 'DEF CON CTF Qualifiers 2024',
    category: 'Binary Exploitation',
    flag: 'Top 3% globally',
  },
  {
    rank: '2nd',
    event: 'PicoCTF 2024',
    category: 'Cryptography',
    flag: 'Among 10,000+ teams',
  },
  {
    rank: '1st',
    event: 'HackTheBox University CTF',
    category: 'Web Exploitation',
    flag: 'Fastest solve — 23 min',
  },
  {
    rank: '5th',
    event: 'Google CTF 2024',
    category: 'Overall',
    flag: 'Top 0.5% worldwide',
  },
  {
    rank: '1st',
    event: 'CyberStorm Regional 2024',
    category: 'Forensics',
    flag: 'Cleared all forensics tracks',
  },
];

const stats = [
  { value: '120+', label: 'CTFs Played' },
  { value: '35+', label: 'Podium Finishes' },
  { value: 'Top 1%', label: 'CTFtime Ranking' },
  { value: '900+', label: 'Flags Captured' },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="tag tag-secondary mb-4">
            <HiOutlineTrophy className="w-3.5 h-3.5" />
            Track Record
          </span>
          <h2 className="section-heading mt-4">
            Competition Highlights
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            A snapshot of our journey across global CTF competitions.
          </p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-6 p-8 mb-12"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="gradient-text font-[family-name:var(--font-heading)] text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold tracking-tight">
                {stat.value}
              </div>
              <div className="text-sm text-muted font-medium mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Achievement Cards */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(340px,1fr))] gap-4">
          {achievements.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass-card p-6 flex items-start gap-4 cursor-pointer"
            >
              {/* Rank Badge */}
              <div
                className="min-w-[52px] h-[52px] rounded-xl flex items-center justify-center font-[family-name:var(--font-heading)] text-base font-bold text-white shrink-0"
                style={{
                  background:
                    item.rank === '1st'
                      ? 'linear-gradient(135deg, var(--color-accent), #059669)'
                      : item.rank === '2nd'
                        ? 'linear-gradient(135deg, #6366F1, #4F46E5)'
                        : 'linear-gradient(135deg, #F59E0B, #D97706)',
                }}
              >
                {item.rank}
              </div>

              <div className="flex-1">
                <h3 className="font-[family-name:var(--font-heading)] text-[1.05rem] font-semibold text-foreground mb-1">
                  {item.event}
                </h3>
                <div className="flex gap-2 items-center flex-wrap">
                  <span className="tag text-[0.7rem] px-2.5 py-1">
                    {item.category}
                  </span>
                  <span className="text-[0.8rem] text-muted flex items-center gap-1">
                    <HiOutlineFlag className="w-3 h-3" />
                    {item.flag}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
