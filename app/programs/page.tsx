import PageShell from '@/components/layout/PageShell';
import { programsPageContent } from '@/content/programs';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import Image from 'next/image';

export default function ProgramsPage() {
  return (
    <PageShell>
      {/* Hero */}
      <section className="py-32 bg-bg-primary">
        <div className="max-w-container-2xl mx-auto px-6 text-center">
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-text-primary mb-6 tracking-tight">
            {programsPageContent.hero.headline}
          </h1>
          <p className="font-body text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            {programsPageContent.hero.subheadline}
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-32 bg-bg-secondary">
        <div className="max-w-container-2xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programsPageContent.programs.map((program) => (
              <Link key={program.id} href={`/programs/${program.id}`}>
                <Card variant="program">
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
                    <div className="flex items-center gap-4 text-sm text-text-muted mb-6 font-medium">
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
                    <ul className="space-y-3">
                      {program.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3 text-base text-text-secondary">
                          <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-bg-primary">
        <div className="max-w-container-2xl mx-auto px-6 text-center">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-text-primary mb-6 tracking-tight">
            Ready to Start?
          </h2>
          <p className="font-body text-xl text-text-secondary max-w-3xl mx-auto mb-10 leading-relaxed">
            Join ELITEFIT today and get access to all programs, expert coaching, and a community that pushes you further.
          </p>
          <Link href="/join">
            <Button variant="primary" size="lg" className="px-12">
              Start Your Trial
            </Button>
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
