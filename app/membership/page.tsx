import PageShell from '@/components/layout/PageShell';
import { membershipPageContent } from '@/content/membership';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Link from 'next/link';

export default function MembershipPage() {
  return (
    <PageShell>
      {/* Hero */}
      <section className="py-24 bg-bg-primary">
        <div className="max-w-container-2xl mx-auto px-6 text-center">
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-text-primary mb-6">
            {membershipPageContent.hero.headline}
          </h1>
          <p className="font-body text-lg text-text-secondary max-w-2xl mx-auto">
            {membershipPageContent.hero.subheadline}
          </p>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-24 bg-bg-secondary">
        <div className="max-w-container-2xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {membershipPageContent.tiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative p-8 rounded-lg ${
                  tier.recommended
                    ? 'bg-bg-tertiary border-2 border-accent shadow-lg'
                    : 'bg-bg-tertiary border border-border'
                }`}
              >
                {tier.recommended && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="status">Most Popular</Badge>
                  </div>
                )}
                <h3 className="font-display font-bold text-2xl text-text-primary mb-2">
                  {tier.name}
                </h3>
                <p className="text-sm text-text-secondary mb-4">{tier.description}</p>
                <div className="mb-6">
                  <span className="font-display text-4xl font-bold text-accent">
                    {tier.price}
                  </span>
                  <span className="text-text-secondary">{tier.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/join">
                  <Button
                    variant={tier.recommended ? 'primary' : 'secondary'}
                    className="w-full"
                  >
                    {tier.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-bg-primary">
        <div className="max-w-container-2xl mx-auto px-6">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-text-primary mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {membershipPageContent.faq.map((item, index) => (
              <div key={index} className="border-b border-border pb-6">
                <h3 className="font-display font-semibold text-lg text-text-primary mb-2">
                  {item.question}
                </h3>
                <p className="font-body text-text-secondary">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-bg-secondary">
        <div className="max-w-container-2xl mx-auto px-6 text-center">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-text-primary mb-6">
            Start Your Trial Today
          </h2>
          <p className="font-body text-lg text-text-secondary max-w-2xl mx-auto mb-8">
            Experience ELITEFIT for 7 days with full access to all facilities and programs.
          </p>
          <Link href="/join">
            <Button variant="primary" size="lg">
              Start Free Trial
            </Button>
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
