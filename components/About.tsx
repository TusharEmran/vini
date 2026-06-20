'use client';

import { motion } from 'framer-motion';
import {
  HiOutlineShieldCheck,
  HiOutlineGlobeAlt,
  HiOutlineLockClosed,
  HiOutlineCpuChip,
} from 'react-icons/hi2';

const specialties = [
  {
    icon: HiOutlineLockClosed,
    title: 'Cryptography',
    description:
      'Breaking ciphers and implementing cryptographic solutions — from classic RSA to modern elliptic curves.',
    color: 'var(--color-accent)',
    bgColor: 'var(--color-accent-light)',
  },
  {
    icon: HiOutlineGlobeAlt,
    title: 'Web Exploitation',
    description:
      'Finding and exploiting web vulnerabilities including XSS, SQLi, SSRF, and advanced deserialization attacks.',
    color: 'var(--color-accent-alt)',
    bgColor: 'var(--color-accent-alt-light)',
  },
  {
    icon: HiOutlineCpuChip,
    title: 'Reverse Engineering',
    description:
      'Disassembling and analyzing binaries to understand hidden logic, unpack malware, and find embedded secrets.',
    color: '#F59E0B',
    bgColor: 'rgba(245, 158, 11, 0.1)',
  },
  {
    icon: HiOutlineShieldCheck,
    title: 'Binary Exploitation',
    description:
      'Exploiting memory corruption, buffer overflows, and heap vulnerabilities to gain code execution.',
    color: '#EF4444',
    bgColor: 'rgba(239, 68, 68, 0.1)',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-surface"
    >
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
            What We Do
          </span>
          <h2 className="section-heading mt-4">
            Our Specialties
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            We compete in international CTF competitions, sharpening our
            skills across the full spectrum of cybersecurity challenges.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6"
        >
          {specialties.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={cardVariants}
                className="glass-card p-8 cursor-pointer flex flex-col gap-4"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: item.bgColor }}
                >
                  <Icon
                    className="w-6 h-6"
                    style={{ color: item.color }}
                  />
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-[0.95rem] text-muted leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
