/**
 * Locations Page Content
 * 
 * On-brand copy for ELITEFIT locations page.
 * All copy follows BRAND_GUIDELINES.md voice.
 * ASSUMPTION: Location addresses and details are fictional placeholders for demo purposes.
 */

export const locationsPageContent = {
  hero: {
    headline: 'Find Your Location.',
    subheadline: 'Premium facilities in prime locations. Train where it works for you.',
  },
  locations: [
    {
      id: 'downtown',
      name: 'Downtown',
      address: '123 Fitness Ave, Suite 100',
      city: 'San Francisco, CA 94102',
      hours: 'Mon-Fri: 5am-11pm | Sat-Sun: 7am-9pm',
      phone: '(415) 555-0123',
      amenities: ['Olympic lifting platform', 'Recovery zone', 'Sauna', 'Parking'],
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop',
    },
    {
      id: 'midtown',
      name: 'Midtown',
      address: '456 Performance Blvd, Floor 2',
      city: 'New York, NY 10001',
      hours: 'Mon-Fri: 6am-10pm | Sat-Sun: 8am-8pm',
      phone: '(212) 555-0456',
      amenities: ['Turf area', 'Cardio theater', 'Smoothie bar', 'Lockers'],
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2070&auto=format&fit=crop',
    },
    {
      id: 'waterfront',
      name: 'Waterfront',
      address: '789 Elite Drive',
      city: 'Miami, FL 33101',
      hours: 'Mon-Fri: 5am-12am | Sat-Sun: 6am-10pm',
      phone: '(305) 555-0789',
      amenities: ['Ocean view', 'Outdoor training', 'Pool', 'Valet'],
      image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=2070&auto=format&fit=crop',
    },
  ],
};
