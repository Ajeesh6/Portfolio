import { Github, Linkedin, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#080B16] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <p className="text-sm font-semibold text-white">
          {SITE_CONFIG.brandName}
        </p>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Ajeesh6"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/ajeesh-vs/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="mailto:ajeeshvs185@gmail.com"
            aria-label="Email"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <p className="text-xs text-slate-400">
          &copy; {currentYear} Ajeesh VS. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
