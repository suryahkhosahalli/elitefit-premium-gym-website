'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { membershipTeaseContent } from '../../content/home';

const MembershipTease = () => {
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
            {membershipTeaseContent.sectionTitle}
          </h2>
          <p className="font-body text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            {membershipTeaseContent.sectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-stagger">
          {membershipTeaseContent.tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative p-10 rounded-xl hover-lift reveal transition-all duration-base ease-out-expo ${
                tier.recommended
                  ? 'bg-bg-glass backdrop-blur-md border-2 border-accent shadow-glow hover:shadow-glow-hover'
                  : 'bg-bg-glass backdrop-blur-md border border-border-subtle hover:border-border'
              }`}
            >
              {tier.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge variant="status" className="px-4 py-2 text-sm font-medium">Most Popular</Badge>
                </div>
              )}
              <h3 className="font-display font-bold text-2xl text-text-primary mb-3 tracking-tight">
                {tier.name}
              </h3>
              <div className="mb-8">
                <span className="font-display text-5xl font-bold text-accent">
                  {tier.price}
                </span>
                <span className="text-text-secondary ml-2">{tier.period}</span>
              </div>
              <ul className="space-y-4 mb-10">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-base text-text-secondary leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href="/join">
                <Button
                  variant={tier.recommended ? 'primary' : 'secondary'}
                  className="w-full hover-glow"
                  size="lg"
                >
                  {tier.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link href="/membership">
            <Button variant="outline" size="lg" className="px-12">
              {membershipTeaseContent.cta}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MembershipTease;
