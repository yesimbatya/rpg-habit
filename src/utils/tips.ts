// Daily motivational tips and productivity advice

export interface Tip {
  text: string;
  category: 'motivation' | 'productivity' | 'mindset' | 'health';
  author?: string;
}

export const tips: Tip[] = [
  // Motivation
  { text: "The only way to do great work is to love what you do.", category: 'motivation', author: 'Steve Jobs' },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", category: 'motivation', author: 'Winston Churchill' },
  { text: "Done is better than perfect. Ship it.", category: 'motivation' },
  { text: "Every expert was once a beginner. Keep pushing.", category: 'motivation' },
  { text: "Your only limit is your mind. Break through it.", category: 'motivation' },
  { text: "Small progress is still progress. Celebrate the wins.", category: 'motivation' },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", category: 'motivation' },
  { text: "You don't have to be great to start, but you have to start to be great.", category: 'motivation' },

  // Productivity
  { text: "Focus on one thing at a time. Multitasking is a myth.", category: 'productivity' },
  { text: "Use the 2-minute rule: if it takes less than 2 minutes, do it now.", category: 'productivity' },
  { text: "Block time for deep work. Guard it fiercely.", category: 'productivity' },
  { text: "Break large tasks into smaller, manageable chunks.", category: 'productivity' },
  { text: "Take breaks. Your brain needs rest to perform at its best.", category: 'productivity' },
  { text: "Review your goals daily. What you focus on expands.", category: 'productivity' },
  { text: "Say no to things that don't align with your priorities.", category: 'productivity' },
  { text: "Automate repetitive tasks. Your time is valuable.", category: 'productivity' },

  // Mindset
  { text: "Embrace failure as a teacher. Every setback is a setup for a comeback.", category: 'mindset' },
  { text: "Growth happens outside your comfort zone.", category: 'mindset' },
  { text: "Compare yourself only to who you were yesterday.", category: 'mindset' },
  { text: "Your thoughts shape your reality. Choose them wisely.", category: 'mindset' },
  { text: "Consistency beats intensity. Show up every day.", category: 'mindset' },
  { text: "Learn to love the process, not just the outcome.", category: 'mindset' },
  { text: "Feedback is a gift. Seek it actively.", category: 'mindset' },
  { text: "What you resist, persists. Acceptance is the first step to change.", category: 'mindset' },

  // Health
  { text: "Sleep is not a luxury, it's a necessity. Protect your 7-8 hours.", category: 'health' },
  { text: "Move your body. A 10-minute walk can boost creativity.", category: 'health' },
  { text: "Stay hydrated. Your brain is 75% water.", category: 'health' },
  { text: "Take eye breaks. Follow the 20-20-20 rule.", category: 'health' },
  { text: "Deep breaths reset your nervous system. Use them.", category: 'health' },
  { text: "Good posture prevents pain. Check yours now.", category: 'health' },
  { text: "Sunlight boosts mood and focus. Get some natural light.", category: 'health' },
  { text: "Eat real food. Your brain needs proper fuel.", category: 'health' },
];

export const getRandomTip = (): Tip => {
  return tips[Math.floor(Math.random() * tips.length)];
};

export const getDailyTip = (): Tip => {
  // Use date as seed for consistent daily tip
  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  return tips[seed % tips.length];
};

export const getTipsByCategory = (category: Tip['category']): Tip[] => {
  return tips.filter((tip) => tip.category === category);
};
