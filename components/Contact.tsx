'use client';

import { motion } from 'framer-motion';
import {
  HiOutlineEnvelope,
  HiOutlineArrowTopRightOnSquare,
} from 'react-icons/hi2';
import { FaDiscord, FaGithub, FaTwitter } from 'react-icons/fa';

const socials = [
  {
    icon: FaDiscord,
    label: 'Discord',
    href: '#',
    description: 'Join our server',
    color: '#5865F2',
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    href: '#',
    description: 'View our writeups',
    color: '#24292F',
  },
  {
    icon: FaTwitter,
    label: 'Twitter',
    href: '#',
    description: 'Follow for updates',
    color: '#1DA1F2',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="tag tag-secondary mb-4">
            <HiOutlineEnvelope className="w-3.5 h-3.5" />
            Get in Touch
          </span>
          <h2 className="section-heading mt-4">
            Ready to Hack With Us?
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Whether you&apos;re a seasoned CTF player or just getting started,
            we&apos;re always looking for passionate minds to join our team.
          </p>
        </motion.div>

        {/* CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card text-center mb-8 p-12"
          style={{
            background:
              'linear-gradient(135deg, rgba(16,185,129,0.04) 0%, rgba(99,102,241,0.04) 100%)',
          }}
        >
          <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold mb-3">
            Join the Team
          </h3>
          <p className="text-muted max-w-xl mx-auto mb-6 leading-relaxed">
            Drop us a message with your CTFtime profile, areas of expertise,
            and a writeup you&apos;re proud of. We&apos;ll get back to you within 48
            hours.
          </p>
          <a
            href="mailto:team@vve-ctf.com"
            className="btn-primary"
          >
            <HiOutlineEnvelope className="w-4.5 h-4.5" />
            team@vve-ctf.com
          </a>
        </motion.div>

        {/* Social Links */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
          {socials.map((social, idx) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 + idx * 0.08 }}
                className="glass-card p-6 flex items-center gap-4 cursor-pointer no-underline"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${social.color}14` }}
                >
                  <Icon
                    className="w-5 h-5"
                    style={{ color: social.color }}
                  />
                </div>
                <div className="flex-1">
                  <div className="font-[family-name:var(--font-heading)] font-semibold text-[0.95rem] text-foreground flex items-center gap-1.5">
                    {social.label}
                    <HiOutlineArrowTopRightOnSquare className="w-3.5 h-3.5 text-muted" />
                  </div>
                  <div className="text-[0.8rem] text-muted mt-0.5">
                    {social.description}
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
