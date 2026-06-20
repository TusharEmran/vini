'use client';

import { motion } from 'framer-motion';
import { HiOutlineUsers } from 'react-icons/hi2';
import {
  SiGithub,
} from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';

const team = [
  {
    name: 'Alex Chen',
    role: 'Team Lead • Pwn',
    bio: 'Specializes in kernel exploitation and heap pwning. 5+ years of CTF experience.',
    avatar: 'AC',
    color: 'var(--color-accent)',
    github: '#',
    linkedin: '#',
  },
  {
    name: 'Sarah Kim',
    role: 'Cryptography Lead',
    bio: 'Number theorist turned CTF player. Expert in lattice-based attacks and RSA variants.',
    avatar: 'SK',
    color: 'var(--color-accent-alt)',
    github: '#',
    linkedin: '#',
  },
  {
    name: 'Marcus Rivera',
    role: 'Web Exploitation',
    bio: 'Full-stack developer with a knack for finding 0-days. Bug bounty hunter in spare time.',
    avatar: 'MR',
    color: '#F59E0B',
    github: '#',
    linkedin: '#',
  },
  {
    name: 'Priya Patel',
    role: 'Reverse Engineering',
    bio: 'Malware analyst and RE wizard. Can disassemble anything from ARM to custom VMs.',
    avatar: 'PP',
    color: '#EF4444',
    github: '#',
    linkedin: '#',
  },
  {
    name: 'James Okonkwo',
    role: 'Forensics & OSINT',
    bio: 'Digital forensics expert. Traces network packets and memory dumps like a detective.',
    avatar: 'JO',
    color: '#8B5CF6',
    github: '#',
    linkedin: '#',
  },
  {
    name: 'Lina Torres',
    role: 'Misc & Steganography',
    bio: 'Creative problem solver who thrives in unusual challenges. Puzzle-solving enthusiast.',
    avatar: 'LT',
    color: '#EC4899',
    github: '#',
    linkedin: '#',
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="tag mb-4">
            <HiOutlineUsers className="w-3.5 h-3.5" />
            The Squad
          </span>
          <h2 className="section-heading mt-4">
            Meet the Team
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            A diverse group of security researchers, developers, and
            competitive hackers united by a passion for breaking things.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-6">
          {team.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-card p-8 flex flex-col gap-4"
            >
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center font-[family-name:var(--font-heading)] text-[1.1rem] font-bold text-white shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${member.color}, ${member.color}88)`,
                  }}
                >
                  {member.avatar}
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-heading)] text-[1.1rem] font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p
                    className="text-[0.85rem] font-medium font-[family-name:var(--font-mono)]"
                    style={{ color: member.color }}
                  >
                    {member.role}
                  </p>
                </div>
              </div>

              <p className="text-[0.925rem] text-muted leading-relaxed flex-1">
                {member.bio}
              </p>

              {/* Social Links */}
              <div className="flex gap-3">
                <a
                  href={member.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} GitHub`}
                  className="w-9 h-9 rounded-xl bg-surface flex items-center justify-center text-muted cursor-pointer transition-all duration-200 border border-border hover:text-foreground hover:border-border-hover"
                >
                  <SiGithub className="w-4 h-4" />
                </a>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} LinkedIn`}
                  className="w-9 h-9 rounded-xl bg-surface flex items-center justify-center text-muted cursor-pointer transition-all duration-200 border border-border hover:text-[#0A66C2] hover:border-border-hover"
                >
                  <FaLinkedin className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
