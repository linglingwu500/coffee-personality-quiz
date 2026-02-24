export interface Personality {
  id: 'bold-adventurer' | 'social-butterfly' | 'indulgent-treat';
  name: string;
  coffee: string;
  tagline: string;
  image: string;
}

export interface QuestionOption {
  text: string;
  personalityId: Personality['id'];
  icon: string;
}

export interface Question {
  text: string;
  options: QuestionOption[];
}

export const personalities: Personality[] = [
  {
    id: 'bold-adventurer',
    name: 'Bold Adventurer',
    coffee: 'Double Espresso',
    tagline: 'You live for intensity',
    image: '/espresso.jpg',
  },
  {
    id: 'social-butterfly',
    name: 'Social Butterfly',
    coffee: 'Cappuccino',
    tagline: 'Coffee is better with company',
    image: '/friends-coffee.jpg',
  },
  {
    id: 'indulgent-treat',
    name: 'Indulgent Treat',
    coffee: 'Mocha with Whip',
    tagline: 'Coffee is dessert',
    image: '/mocha.jpg',
  },
];

export const questions: Question[] = [
  {
    text: 'Which fictional world would you most want to visit?',
    options: [
      { text: 'The Marvel Universe - endless excitement and adventure', personalityId: 'bold-adventurer', icon: '⚡' },
      { text: 'Hogwarts - magical friendships and community', personalityId: 'social-butterfly', icon: '🏰' },
      { text: "Willy Wonka's Chocolate Factory - pure indulgence", personalityId: 'indulgent-treat', icon: '🍫' },
    ],
  },
  {
    text: 'Pick your ideal weekend plans:',
    options: [
      { text: 'Skydiving or bungee jumping', personalityId: 'bold-adventurer', icon: '🪂' },
      { text: 'A house party with 50 friends', personalityId: 'social-butterfly', icon: '🎉' },
      { text: 'Spa day and fancy brunch', personalityId: 'indulgent-treat', icon: '💆' },
    ],
  },
  {
    text: 'Which superhero movie vibe do you prefer?',
    options: [
      { text: 'High-stakes action with explosions', personalityId: 'bold-adventurer', icon: '💥' },
      { text: 'The team-up movie - everyone working together', personalityId: 'social-butterfly', icon: '🤝' },
      { text: 'The fun, lighthearted romp with plenty of laughs', personalityId: 'indulgent-treat', icon: '😄' },
    ],
  },
  {
    text: 'Pick your Netflix binge:',
    options: [
      { text: 'A thriller that keeps you on the edge of your seat', personalityId: 'bold-adventurer', icon: '🔪' },
      { text: 'A reality TV show with all the drama and characters', personalityId: 'social-butterfly', icon: '📺' },
      { text: 'A feel-good movie or series that\'s pure comfort watching', personalityId: 'indulgent-treat', icon: '🍿' },
    ],
  },
  {
    text: "What's your ideal party role?",
    options: [
      { text: 'First on the dance floor, last to leave', personalityId: 'bold-adventurer', icon: '💃' },
      { text: 'The host making sure everyone\'s having fun', personalityId: 'social-butterfly', icon: '🎤' },
      { text: 'The one enjoying the snacks and drinks all night', personalityId: 'indulgent-treat', icon: '🍷' },
    ],
  },
  {
    text: 'Which character archetype do you relate to most?',
    options: [
      { text: 'The risk-taker who charges into danger', personalityId: 'bold-adventurer', icon: '🚀' },
      { text: 'The social connector who brings everyone together', personalityId: 'social-butterfly', icon: '🤝' },
      { text: 'The one who knows all the best food spots', personalityId: 'indulgent-treat', icon: '🍽️' },
    ],
  },
  {
    text: 'Pick your dream vacation:',
    options: [
      { text: 'Extreme adventure - climbing Everest, safaris, volcanoes', personalityId: 'bold-adventurer', icon: '🏔️' },
      { text: 'Group trip with all your best friends', personalityId: 'social-butterfly', icon: '👯' },
      { text: 'All-inclusive resort with unlimited food and drinks', personalityId: 'indulgent-treat', icon: '🏝️' },
    ],
  },
];
