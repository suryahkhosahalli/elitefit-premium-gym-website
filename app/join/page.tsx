'use client';

import React, { useState } from 'react';
import PageShell from '@/components/layout/PageShell';
import { contactPageContent } from '@/content/contact';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import Button from '@/components/ui/Button';

export default function JoinPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <PageShell>
        <section className="py-24 bg-bg-primary">
          <div className="max-w-container-2xl mx-auto px-6 text-center">
            <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-bg-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-text-primary mb-6">
              Thank You
            </h1>
            <p className="font-body text-lg text-text-secondary max-w-2xl mx-auto mb-8">
              {contactPageContent.form.success}
            </p>
            <Button variant="primary" size="lg" onClick={() => setIsSubmitted(false)}>
              Submit Another
            </Button>
          </div>
        </section>
      </PageShell>
    );
  }

  return (
    <PageShell>
      {/* Hero */}
      <section className="py-24 bg-bg-primary">
        <div className="max-w-container-2xl mx-auto px-6 text-center">
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-text-primary mb-6">
            {contactPageContent.hero.headline}
          </h1>
          <p className="font-body text-lg text-text-secondary max-w-2xl mx-auto">
            {contactPageContent.hero.subheadline}
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-24 bg-bg-secondary">
        <div className="max-w-container-xl mx-auto px-6">
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  id="firstName"
                  label={contactPageContent.form.firstName}
                  placeholder="John"
                  required
                />
                <Input
                  id="lastName"
                  label={contactPageContent.form.lastName}
                  placeholder="Doe"
                  required
                />
              </div>
              <Input
                id="email"
                label={contactPageContent.form.email}
                type="email"
                placeholder="john@example.com"
                required
              />
              <Input
                id="phone"
                label={contactPageContent.form.phone}
                type="tel"
                placeholder="(555) 555-0123"
              />
              <Select
                id="location"
                label={contactPageContent.form.location}
                options={contactPageContent.locations}
                required
              />
              <Select
                id="interest"
                label={contactPageContent.form.interest}
                options={contactPageContent.interests}
                required
              />
              <Textarea
                id="message"
                label={contactPageContent.form.message}
                placeholder="Tell us about your fitness goals..."
                rows={4}
              />
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                isLoading={isSubmitting}
                disabled={isSubmitting}
              >
                {isSubmitting ? contactPageContent.form.submitting : contactPageContent.form.submit}
              </Button>
            </form>

            {/* Contact Info */}
            <div className="mt-12 pt-12 border-t border-border">
              <h3 className="font-display font-semibold text-xl text-text-primary mb-6 text-center">
                Other Ways to Reach Us
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <p className="text-sm text-text-muted mb-1">Email</p>
                  <p className="text-text-primary">{contactPageContent.contact.email}</p>
                </div>
                <div>
                  <p className="text-sm text-text-muted mb-1">Phone</p>
                  <p className="text-text-primary">{contactPageContent.contact.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-text-muted mb-1">Hours</p>
                  <p className="text-text-primary">{contactPageContent.contact.hours}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
