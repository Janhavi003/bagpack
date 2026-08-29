'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Brand from '@/components/Brand';

export default function LandingNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Brand />
        <nav className="nav-links" aria-label="Primary">
          <a href="#product">Product</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <div className="nav-actions">
          <Link href="/login" className="btn ghost">
            Sign in
          </Link>
          <Link href="/signup" className="btn primary">
            Get Started
          </Link>
          <button
            type="button"
            className="btn icon-btn nav-mobile-toggle"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="nav-mobile" aria-label="Mobile">
          <a href="#product" onClick={() => setOpen(false)}>
            Product
          </a>
          <a href="#features" onClick={() => setOpen(false)}>
            Features
          </a>
          <a href="#how-it-works" onClick={() => setOpen(false)}>
            How it works
          </a>
          <Link href="/login" onClick={() => setOpen(false)}>
            Sign in
          </Link>
          <Link
            href="/signup"
            className="btn primary"
            onClick={() => setOpen(false)}
          >
            Get Started
          </Link>
        </nav>
      )}
    </header>
  );
}
