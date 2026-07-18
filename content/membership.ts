/**
 * Membership Page Content
 * 
 * On-brand copy for ELITEFIT membership page.
 * All copy follows BRAND_GUIDELINES.md voice.
 */

export const membershipPageContent = {
  hero: {
    headline: 'Invest in Yourself.',
    subheadline: 'Membership tiers for every commitment level. Choose your path to elite performance.',
  },
  tiers: [
    {
      name: 'Essential',
      price: '$149',
      period: '/month',
      description: 'Access to premium facilities and basic amenities.',
      features: [
        'Unlimited gym access',
        'Locker room access',
        'Basic equipment',
        'Mobile app access',
        'Free parking',
      ],
      recommended: false,
      cta: 'Get Started',
    },
    {
      name: 'Performance',
      price: '$249',
      period: '/month',
      description: 'Everything in Essential plus group classes and program access.',
      features: [
        'Everything in Essential',
        'Small group classes',
        'Program access',
        'Nutrition guidance',
        'Progress tracking',
        'Towel service',
      ],
      recommended: true,
      cta: 'Most Popular',
    },
    {
      name: 'Elite',
      price: '$399',
      period: '/month',
      description: 'Everything in Performance plus personalized coaching.',
      features: [
        'Everything in Performance',
        '1-on-1 coaching',
        'Custom programming',
        'Recovery tools',
        'Priority booking',
        'Private locker',
        'Guest passes',
      ],
      recommended: false,
      cta: 'Go Elite',
    },
  ],
  faq: [
    {
      question: 'Can I freeze my membership?',
      answer: 'Yes, you can freeze your membership for up to 3 months per year for medical reasons or travel.',
    },
    {
      question: 'Is there a commitment period?',
      answer: 'All memberships are month-to-month with no long-term commitment. Cancel anytime with 30 days notice.',
    },
    {
      question: 'Can I upgrade or downgrade my tier?',
      answer: 'Yes, you can change your tier at any time. Changes take effect at the start of the next billing cycle.',
    },
    {
      question: 'What\'s included in the trial?',
      answer: 'The 7-day trial includes full access to all facilities, group classes, and a complimentary orientation session.',
    },
  ],
};
