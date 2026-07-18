'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import Card from '../ui/Card';
import AnimatedStatistic from '../ui/AnimatedStatistic';
import { socialProofContent } from '../../content/home';

const SocialProof = () => {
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
    <section className="py-32 bg-bg-primary">
      <div className="max-w-container-2xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-text-primary mb-6 tracking-tight">
            {socialProofContent.sectionTitle}
          </h2>
          <p className="font-body text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            {socialProofContent.sectionSubtitle}
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-24 animate-stagger">
          {socialProofContent.statistics.map((stat) => (
            <AnimatedStatistic
              key={stat.label}
              value={stat.value}
              label={stat.label}
              suffix={stat.suffix}
            />
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-stagger">
          {socialProofContent.testimonials.map((testimonial) => (
            <Card key={testimonial.id} variant="testimonial" className="p-8 hover-lift reveal">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-lg text-text-primary tracking-tight">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-text-secondary font-medium">{testimonial.role}</p>
                </div>
              </div>
              <blockquote className="font-body text-lg text-text-primary mb-6 leading-relaxed">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <div className="inline-block px-4 py-2 bg-bg-glass border border-border-subtle rounded-full">
                <span className="text-sm font-body text-accent font-medium">
                  {testimonial.result}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
