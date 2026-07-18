'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Button from '../ui/Button';
import { heroContent } from '../../content/home';

const Hero = () => {
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    reveals.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroContent.backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/60 via-bg-primary/80 to-bg-primary" />
      </div>

      {/* Subtle grain overlay for texture */}
      <div className="absolute inset-0 z-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIi8+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiMwMDAiLz4KPC9zdmc+')] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-container-2xl mx-auto px-6 text-center pt-24 animate-stagger">
        <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-text-primary mb-8 tracking-tight leading-tight reveal">
          {heroContent.headline}
        </h1>
        <p className="font-body text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto mb-12 leading-relaxed reveal">
          {heroContent.subheadline}
        </p>
        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center reveal">
          <Link href="/join">
            <Button variant="primary" size="lg" className="w-full sm:w-auto px-10 py-4 text-lg hover-glow">
              {heroContent.primaryCTA}
            </Button>
          </Link>
          <Link href="/locations">
            <Button variant="secondary" size="lg" className="w-full sm:w-auto px-10 py-4 text-lg">
              {heroContent.secondaryCTA}
            </Button>
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3">
        <span className="text-xs font-body text-text-secondary uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
