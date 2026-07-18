import PageShell from '@/components/layout/PageShell';
import { trainersPageContent } from '@/content/trainers';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import Image from 'next/image';

export default function TrainersPage() {
  return (
    <PageShell>
      {/* Hero */}
      <section className="py-32 bg-bg-primary">
        <div className="max-w-container-2xl mx-auto px-6 text-center">
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-text-primary mb-6 tracking-tight">
            {trainersPageContent.hero.headline}
          </h1>
          <p className="font-body text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            {trainersPageContent.hero.subheadline}
          </p>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="py-32 bg-bg-secondary">
        <div className="max-w-container-2xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainersPageContent.trainers.map((trainer) => (
              <Card key={trainer.id} variant="trainer" className="p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="relative w-20 h-20 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                      src={trainer.image}
                      alt={trainer.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-2xl text-text-primary tracking-tight">
                      {trainer.name}
                    </h3>
                    <p className="text-base text-accent font-medium">{trainer.role}</p>
                  </div>
                </div>
                <p className="font-body text-base text-text-secondary mb-6 leading-relaxed">
                  {trainer.bio}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {trainer.specialties.map((specialty) => (
                    <Badge key={specialty} variant="category">
                      {specialty}
                    </Badge>
                  ))}
                </div>
                <div className="border-t border-border-subtle pt-6">
                  <p className="text-xs text-text-muted mb-3 uppercase tracking-wider">Certifications:</p>
                  <div className="flex flex-wrap gap-2">
                    {trainer.certifications.map((cert) => (
                      <span key={cert} className="text-sm text-text-secondary">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-bg-primary">
        <div className="max-w-container-2xl mx-auto px-6 text-center">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-text-primary mb-6 tracking-tight">
            Ready to Train with Us?
          </h2>
          <p className="font-body text-xl text-text-secondary max-w-3xl mx-auto mb-10 leading-relaxed">
            Book a consultation with one of our expert coaches to discuss your goals.
          </p>
          <Link href="/join">
            <Button variant="primary" size="lg" className="px-12">
              Book Consultation
            </Button>
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
