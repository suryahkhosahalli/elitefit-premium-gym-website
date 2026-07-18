import PageShell from '@/components/layout/PageShell';
import { locationsPageContent } from '@/content/locations';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import Image from 'next/image';

export default function LocationsPage() {
  return (
    <PageShell>
      {/* Hero */}
      <section className="py-32 bg-bg-primary">
        <div className="max-w-container-2xl mx-auto px-6 text-center">
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-text-primary mb-6 tracking-tight">
            {locationsPageContent.hero.headline}
          </h1>
          <p className="font-body text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            {locationsPageContent.hero.subheadline}
          </p>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-32 bg-bg-secondary">
        <div className="max-w-container-2xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {locationsPageContent.locations.map((location) => (
              <Card key={location.id} variant="location" className="p-8">
                <div className="h-48 overflow-hidden rounded-lg mb-4 relative">
                  <Image
                    src={location.image}
                    alt={location.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <h3 className="font-display font-semibold text-2xl text-text-primary mb-3 tracking-tight">
                  {location.name}
                </h3>
                <p className="text-base text-text-secondary mb-1">{location.address}</p>
                <p className="text-base text-text-secondary mb-6">{location.city}</p>
                <div className="border-t border-border-subtle pt-6 mb-6">
                  <p className="text-xs text-text-muted mb-2 uppercase tracking-wider">Hours</p>
                  <p className="text-base text-text-secondary mb-6">{location.hours}</p>
                  <p className="text-xs text-text-muted mb-2 uppercase tracking-wider">Phone</p>
                  <p className="text-base text-text-secondary mb-6">{location.phone}</p>
                  <p className="text-xs text-text-muted mb-3 uppercase tracking-wider">Amenities</p>
                  <div className="flex flex-wrap gap-2">
                    {location.amenities.map((amenity) => (
                      <span key={amenity} className="text-xs bg-bg-glass border border-border-subtle px-3 py-1.5 rounded-full text-text-secondary">
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
                <Link href="/join">
                  <Button variant="secondary" className="w-full">
                    Book Tour
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-bg-primary">
        <div className="max-w-container-2xl mx-auto px-6 text-center">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-text-primary mb-6 tracking-tight">
            Don&apos;t See Your Location?
          </h2>
          <p className="font-body text-xl text-text-secondary max-w-3xl mx-auto mb-10 leading-relaxed">
            We&apos;re expanding rapidly. Sign up for updates on new locations coming to your area.
          </p>
          <Link href="/join">
            <Button variant="outline" size="lg" className="px-12">
              Get Updates
            </Button>
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
