/**
 * Home Page Content
 * 
 * On-brand copy for ELITEFIT home page sections.
 * All copy follows BRAND_GUIDELINES.md voice: short, punchy, imperative.
 * No Lorem Ipsum - all content is final or clearly fictional placeholder.
 */

export const heroContent = {
  headline: 'Your Limits End Here.',
  subheadline: 'Elite training, engineered like a product. For those who refuse to compromise on quality.',
  primaryCTA: 'Start Your Trial',
  secondaryCTA: 'Book a Tour',
  // ASSUMPTION: Using placeholder imagery from Unsplash that matches cinematic, high-contrast direction
  // Real brand photography will replace these URLs
  backgroundImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop',
} as const;

export const programsPreviewContent = {
  sectionTitle: 'Programs That Work.',
  sectionSubtitle: 'Built by coaches. Backed by science. Designed for results.',
  cta: 'Explore All Programs',
  programs: [
    {
      id: 'strength',
      title: 'Strength Foundations',
      description: 'Build raw power with compound movements and progressive overload.',
      duration: '8 weeks',
      intensity: 'High',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop',
      category: 'Strength',
    },
    {
      id: 'hiit',
      title: 'HIIT Performance',
      description: 'Maximum intensity. Minimum time. Maximum results.',
      duration: '6 weeks',
      intensity: 'Very High',
      image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=2070&auto=format&fit=crop',
      category: 'HIIT',
    },
    {
      id: 'recovery',
      title: 'Recovery Protocol',
      description: 'Mobility, flexibility, and active recovery for long-term performance.',
      duration: '4 weeks',
      intensity: 'Low',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop',
      category: 'Recovery',
    },
  ],
} as const;

export const socialProofContent = {
  sectionTitle: 'Numbers Don\'t Lie.',
  sectionSubtitle: 'Real results from real members.',
  statistics: [
    { value: 2500, label: 'Active Members', suffix: '+' },
    { value: 98, label: 'Satisfaction Rate', suffix: '%' },
    { value: 15, label: 'Expert Coaches', suffix: '' },
    { value: 50, label: 'Programs Available', suffix: '+' },
  ],
  testimonials: [
    {
      id: 1,
      quote: 'ELITEFIT changed how I think about training. The programming is precise, the facility is premium, and the results speak for themselves.',
      name: 'Jordan Chen',
      role: 'Software Engineer',
      result: 'Lost 20 lbs, gained 10 lbs muscle',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    },
    {
      id: 2,
      quote: 'I\'ve trained at gyms across the city. ELITEFIT is the only one that treats fitness like a product — every session engineered for impact.',
      name: 'Sarah Martinez',
      role: 'Marketing Director',
      result: 'Completed 3 programs in 6 months',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
    },
    {
      id: 3,
      quote: 'The coaching here is next level. They don\'t just count reps — they understand movement, programming, and progress.',
      name: 'Marcus Johnson',
      role: 'Finance Manager',
      result: 'PR\'d in all major lifts',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    },
  ],
} as const;

export const membershipTeaseContent = {
  sectionTitle: 'Invest in Yourself.',
  sectionSubtitle: 'Membership tiers for every commitment level.',
  cta: 'Compare Plans',
  tiers: [
    {
      name: 'Essential',
      price: '$149',
      period: '/month',
      features: [
        'Unlimited gym access',
        'Locker room access',
        'Basic equipment',
        'Mobile app access',
      ],
      recommended: false,
      cta: 'Get Started',
    },
    {
      name: 'Performance',
      price: '$249',
      period: '/month',
      features: [
        'Everything in Essential',
        'Small group classes',
        'Program access',
        'Nutrition guidance',
        'Progress tracking',
      ],
      recommended: true,
      cta: 'Most Popular',
    },
    {
      name: 'Elite',
      price: '$399',
      period: '/month',
      features: [
        'Everything in Performance',
        '1-on-1 coaching',
        'Custom programming',
        'Recovery tools',
        'Priority booking',
      ],
      recommended: false,
      cta: 'Go Elite',
    },
  ],
};
