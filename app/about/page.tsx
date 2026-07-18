import PageShell from '@/components/layout/PageShell';
import { aboutPageContent } from '@/content/about';
import Button from '@/components/ui/Button';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <PageShell>
      {/* Hero */}
      <section className="py-24 bg-bg-primary">
        <div className="max-w-container-2xl mx-auto px-6 text-center">
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-text-primary mb-6">
            {aboutPageContent.hero.headline}
          </h1>
          <p className="font-body text-lg text-text-secondary max-w-2xl mx-auto">
            {aboutPageContent.hero.subheadline}
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-bg-secondary">
        <div className="max-w-container-2xl mx-auto px-6">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-text-primary mb-12 text-center">
            Our Story
          </h2>
          <div className="max-w-3xl mx-auto">
            {aboutPageContent.story.map((milestone) => (
              <div key={milestone.year} className="relative pl-8 pb-12 last:pb-0">
                <div className="absolute left-0 top-0 w-4 h-4 bg-accent rounded-full" />
                <div className="absolute left-2 top-4 bottom-0 w-0.5 bg-border last:hidden" />
                <div className="font-display text-2xl font-bold text-accent mb-2">
                  {milestone.year}
                </div>
                <h3 className="font-display font-semibold text-xl text-text-primary mb-2">
                  {milestone.title}
                </h3>
                <p className="font-body text-text-secondary">{milestone.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-bg-primary">
        <div className="max-w-container-2xl mx-auto px-6">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-text-primary mb-12 text-center">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {aboutPageContent.values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="w-16 h-16 bg-bg-tertiary rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display font-semibold text-xl text-text-primary mb-2">
                  {value.title}
                </h3>
                <p className="font-body text-text-secondary">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-bg-secondary">
        <div className="max-w-container-2xl mx-auto px-6 text-center">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-text-primary mb-6">
            Join Our Community
          </h2>
          <p className="font-body text-lg text-text-secondary max-w-2xl mx-auto mb-8">
            Be part of something bigger. Train with people who push you further.
          </p>
          <Link href="/join">
            <Button variant="primary" size="lg">
              Start Your Journey
            </Button>
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
