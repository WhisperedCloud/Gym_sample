export const programs = [
  {
    id: "weight-loss",
    title: "Weight Loss",
    description: "High-intensity workouts designed to burn calories and shed fat effectively.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=1000",
    difficulty: "Beginner",
    duration: "45 Min",
    calories: "500+",
  },
  {
    id: "muscle-gain",
    title: "Muscle Gain",
    description: "Hypertrophy-focused training to build lean muscle mass and strength.",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=1000",
    difficulty: "Advanced",
    duration: "60 Min",
    calories: "400+",
  },
  {
    id: "functional-training",
    title: "Functional Training",
    description: "Enhance everyday movement, core stability, and overall body agility.",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=1000",
    difficulty: "Intermediate",
    duration: "50 Min",
    calories: "450+",
  },
  {
    id: "yoga",
    title: "Power Yoga",
    description: "Improve flexibility, balance, and mental focus with dynamic flows.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000",
    difficulty: "All Levels",
    duration: "60 Min",
    calories: "300+",
  },
];

export const trainers = [
  {
    id: 1,
    name: "Alex Sterling",
    role: "Head Coach & Founder",
    specialty: "Bodybuilding",
    experience: "10+ Years",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1000",
    socials: { ig: "#", x: "#" },
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    role: "Lead Trainer",
    specialty: "HIIT & Cardio",
    experience: "7 Years",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=80&w=1000",
    socials: { ig: "#", x: "#" },
  },
  {
    id: 3,
    name: "Marcus Chen",
    role: "Senior Trainer",
    specialty: "Functional Training",
    experience: "8 Years",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=1000",
    socials: { ig: "#", x: "#" },
  },
];

export const pricing = [
  {
    tier: "Starter",
    priceMonthly: 49,
    priceYearly: 39,
    features: [
      "Full Gym Access",
      "Free Fitness Consultation",
      "Locker Room Access",
      "1 Group Class / Week"
    ],
    highlighted: false,
  },
  {
    tier: "Pro",
    priceMonthly: 89,
    priceYearly: 75,
    features: [
      "Everything in Starter",
      "Unlimited Group Classes",
      "Monthly Body Composition",
      "Sauna & Spa Access"
    ],
    highlighted: true,
  },
  {
    tier: "Elite",
    priceMonthly: 149,
    priceYearly: 125,
    features: [
      "Everything in Pro",
      "2 PT Sessions / Month",
      "Priority Booking",
      "Nutrition Plan"
    ],
    highlighted: false,
  },
];

export const testimonials = [
  {
    id: 1,
    name: "David R.",
    text: "AURA completely transformed my approach to fitness. The trainers are world-class.",
    role: "Member since 2022",
  },
  {
    id: 2,
    name: "Emily C.",
    text: "The facilities are unmatched. It feels like a premium club, not just a gym.",
    role: "Member since 2023",
  },
  {
    id: 3,
    name: "James T.",
    text: "The Pro membership is worth every penny. The sauna after a hard workout is incredible.",
    role: "Member since 2021",
  },
];

export const faqs = [
  {
    question: "What are your operating hours?",
    answer: "We are open 24/7 for Elite members. Standard hours are 5:00 AM to 11:00 PM every day.",
  },
  {
    question: "Do you offer personal training?",
    answer: "Yes, we have world-class personal trainers. You can book sessions individually or get them included in the Elite membership.",
  },
  {
    question: "Is there a parking facility?",
    answer: "Yes, we offer complimentary valet parking for all members.",
  },
];
