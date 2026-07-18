'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { programsPreviewContent } from '../../content/home';

const ProgramsPreview = () => {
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
    <section className="py-32 bg-bg-secondary">
      <div className="max-w-container-2xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-text-primary mb-6 tracking-tight">
            {programsPreviewContent.sectionTitle}
          </h2>
          <p className="font-body text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            {programsPreviewContent.sectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-stagger">
          {programsPreviewContent.programs.map((program) => (
            <Link key={program.id} href={`/programs/${program.id}`}>
              <Card variant="program" className="hover-lift reveal">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    className="object-cover transition-transform duration-slow ease-out-expo group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-base ease-out-expo flex items-end justify-center pb-6">
                    <span className="text-accent font-display font-medium text-lg">View Program →</span>
                  </div>
                </div>
                <div className="p-8">
                  <Badge variant="category" className="mb-4">
                    {program.category}
                  </Badge>
                  <h3 className="font-display font-semibold text-2xl text-text-primary mb-3 tracking-tight">
                    {program.title}
                  </h3>
                  <p className="font-body text-base text-text-secondary mb-6 leading-relaxed">
                    {program.description}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-text-muted font-medium">
                    <span className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {program.duration}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      {program.intensity}
                    </span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link href="/programs">
            <Button variant="secondary" size="lg" className="px-12">
              {programsPreviewContent.cta}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProgramsPreview;
