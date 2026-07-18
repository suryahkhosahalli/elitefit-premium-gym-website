/**
 * Programs Page Content
 * 
 * On-brand copy for ELITEFIT programs page.
 * All copy follows BRAND_GUIDELINES.md voice.
 */

export const programsPageContent = {
  hero: {
    headline: 'Programs That Work.',
    subheadline: 'Built by coaches. Backed by science. Designed for results.',
  },
  categories: [
    { id: 'all', label: 'All Programs' },
    { id: 'strength', label: 'Strength' },
    { id: 'hiit', label: 'HIIT' },
    { id: 'recovery', label: 'Recovery' },
    { id: 'nutrition', label: 'Nutrition' },
  ],
  programs: [
    {
      id: 'strength-foundations',
      title: 'Strength Foundations',
      description: 'Build raw power with compound movements and progressive overload. Perfect for beginners and intermediate lifters.',
      duration: '8 weeks',
      intensity: 'High',
      category: 'Strength',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop',
      features: ['4x/week training', 'Video tutorials', 'Progress tracking', 'Nutrition guide'],
    },
    {
      id: 'hiit-performance',
      title: 'HIIT Performance',
      description: 'Maximum intensity. Minimum time. Maximum results. Burn fat and build conditioning in 30-minute sessions.',
      duration: '6 weeks',
      intensity: 'Very High',
      category: 'HIIT',
      image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=2070&auto=format&fit=crop',
      features: ['3x/week training', 'Heart rate zones', 'Calorie tracking', 'Recovery protocols'],
    },
    {
      id: 'recovery-protocol',
      title: 'Recovery Protocol',
      description: 'Mobility, flexibility, and active recovery for long-term performance. Essential for anyone training hard.',
      duration: '4 weeks',
      intensity: 'Low',
      category: 'Recovery',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop',
      features: ['Daily mobility', 'Foam rolling', 'Stretch routines', 'Sleep optimization'],
    },
    {
      id: 'hypertrophy',
      title: 'Hypertrophy Blueprint',
      description: 'Build lean muscle with science-backed volume and intensity. For those ready to add size.',
      duration: '10 weeks',
      intensity: 'High',
      category: 'Strength',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop',
      features: ['5x/week training', 'Muscle group splits', 'Volume progression', 'Supplement guidance'],
    },
    {
      id: 'athletic-performance',
      title: 'Athletic Performance',
      description: 'Speed, agility, and power training for athletes. Translate gym gains to sport performance.',
      duration: '8 weeks',
      intensity: 'Very High',
      category: 'HIIT',
      image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=2070&auto=format&fit=crop',
      features: ['Plyometrics', 'Speed drills', 'Agility ladders', 'Sport-specific'],
    },
    {
      id: 'nutrition-foundation',
      title: 'Nutrition Foundation',
      description: 'Fuel your training with precision. Learn macros, meal timing, and sustainable eating habits.',
      duration: '6 weeks',
      intensity: 'Low',
      category: 'Nutrition',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2070&auto=format&fit=crop',
      features: ['Macro calculation', 'Meal plans', 'Recipe library', 'Shopping lists'],
    },
  ],
};
