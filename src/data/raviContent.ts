export type MemoryCategory = 'All' | 'Celebration' | 'Brotherhood' | 'Portraits';

export interface PhotoMemory {
  id: string;
  src: string;
  alt: string;
  title: string;
  moment: string;
  category: Exclude<MemoryCategory, 'All'>;
  story: string;
  objectPosition: string;
  bentoSpan: string;
}

export interface HeartfeltQuote {
  id: string;
  text: string;
  subtitle: string;
  theme: string;
}

export interface BrotherhoodChapter {
  number: string;
  title: string;
  description: string;
}

export const RAVI_FULL_NAME = 'Ravi Kumar Chaursiya';
export const RAVI_FIRST_NAME = 'Ravi';

// Custom AI-generated circular birthday crest logo & festive garland backdrop
export const RAVI_LOGO_SRC = '/src/assets/images/ravi_birthday_logo_1797087884557.jpg';
export const GARLAND_DIVIDER_SRC = '/src/assets/images/birthday_garland_divider_1797087879673.jpg';

export interface HeroShowcaseItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  moment: string;
  objectPosition: string;
}

export const HERO_SHOWCASE_ITEMS: HeroShowcaseItem[] = [
  {
    id: 'marigold-celebration',
    src: '/assets/aistudio/IMG20220729225713-01_15d58782.jpeg',
    alt: 'Ravi Kumar Chaursiya standing beneath vibrant yellow and magenta flower garlands in a crisp white shirt',
    title: 'Under the Festive Garlands',
    moment: 'Birthday Boy · December 14 Celebration',
    objectPosition: 'object-top',
  },
  {
    id: 'golden-lounge',
    src: '/assets/aistudio/IMG20220729230122-01_fbee6b38.jpeg',
    alt: 'Ravi Kumar Chaursiya relaxing in a crisp white patterned shirt against a warm marigold-orange wall',
    title: 'Golden Hour Ease',
    moment: 'Classic Style · Effortless Presence',
    objectPosition: 'object-center',
  },
  {
    id: 'brothers-together',
    src: '/assets/aistudio/Snapchat-160838141_057d624f.jpg',
    alt: 'Ravi Kumar Chaursiya smiling alongside his close friend in a warm indoor selfie',
    title: 'Brothers Beyond Years',
    moment: 'Friendship · Unfiltered Moments',
    objectPosition: 'object-top',
  },
  {
    id: 'park-portrait',
    src: '/assets/aistudio/IMG_20240523_232354_611568f7.jpg',
    alt: 'Close-up outdoor portrait of Ravi Kumar Chaursiya wearing glasses against fresh green lawns',
    title: 'Calm Eyes, Steady Heart',
    moment: 'Outdoor Portrait · May Memory',
    objectPosition: 'object-top',
  },
  {
    id: 'beanbag-chill',
    src: '/assets/aistudio/Snapchat-1274305161_d5e40416.jpg',
    alt: 'Ravi Kumar Chaursiya lounging on an orange beanbag wearing a checkered shirt and dark trousers',
    title: 'Unscripted Hangout',
    moment: 'Everyday Joy · Best Company',
    objectPosition: 'object-top',
  },
  {
    id: 'candid-smile',
    src: '/assets/aistudio/Snapchat-869093313_ac7b2de6.jpg',
    alt: 'Candid photo of Ravi Kumar Chaursiya seated casually in his plaid shirt',
    title: 'Always Keeping It Real',
    moment: 'Candid Frame · Pure Authenticity',
    objectPosition: 'object-top',
  },
];

export const PHOTO_MEMORIES: PhotoMemory[] = [
  {
    id: 'marigold-celebration',
    src: '/assets/aistudio/IMG20220729225713-01_15d58782.jpeg',
    alt: 'Ravi Kumar Chaursiya standing beneath vibrant yellow and magenta flower garlands in a crisp white shirt',
    title: 'Under the Festive Garlands',
    moment: 'Festive Evening · Sharp in White',
    category: 'Celebration',
    story:
      'Every celebration feels complete the moment Ravi walks in. Dressed sharp under bright garlands, carrying that calm smile that puts everyone in the room at ease.',
    objectPosition: 'object-top',
    bentoSpan: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'brothers-together',
    src: '/assets/aistudio/Snapchat-160838141_057d624f.jpg',
    alt: 'Ravi Kumar Chaursiya smiling alongside his close friend in a warm indoor selfie',
    title: 'Brothers Beyond Years',
    moment: 'Friendship · Unfiltered Moments',
    category: 'Brotherhood',
    story:
      'Some friendships are measured in conversations, and the rarest ones are measured in loyalty. Thank you for always standing beside us through every high and every quiet storm.',
    objectPosition: 'object-top',
    bentoSpan: 'md:col-span-1 md:row-span-2',
  },
  {
    id: 'golden-lounge',
    src: '/assets/aistudio/IMG20220729230122-01_fbee6b38.jpeg',
    alt: 'Ravi Kumar Chaursiya relaxing in a crisp white patterned shirt against a warm marigold-orange wall',
    title: 'Golden Hour Ease',
    moment: 'Classic Style · Effortless Presence',
    category: 'Celebration',
    story:
      'Relaxed, grounded, and always carrying quiet confidence. Here is to many more evenings filled with good music, warm laughter, and big milestones.',
    objectPosition: 'object-center',
    bentoSpan: 'md:col-span-2 md:row-span-1',
  },
  {
    id: 'park-portrait',
    src: '/assets/aistudio/IMG_20240523_232354_611568f7.jpg',
    alt: 'Close-up outdoor portrait of Ravi Kumar Chaursiya wearing glasses against fresh green lawns',
    title: 'Calm Eyes, Steady Heart',
    moment: 'Outdoor Portrait · May Memory',
    category: 'Portraits',
    story:
      'A candid afternoon pause — the steady focus and genuine warmth that make Ravi the friend everyone trusts first when life gets real.',
    objectPosition: 'object-top',
    bentoSpan: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'beanbag-chill',
    src: '/assets/aistudio/Snapchat-1274305161_d5e40416.jpg',
    alt: 'Ravi Kumar Chaursiya lounging on an orange beanbag wearing a checkered shirt and dark trousers',
    title: 'Unscripted Hangout',
    moment: 'Everyday Joy · Best Company',
    category: 'Portraits',
    story:
      'The best memories rarely need grand plans — just a comfortable seat, endless jokes, and a friend whose company turns ordinary afternoons into stories we still retell.',
    objectPosition: 'object-top',
    bentoSpan: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'candid-smile',
    src: '/assets/aistudio/Snapchat-869093313_ac7b2de6.jpg',
    alt: 'Candid photo of Ravi Kumar Chaursiya seated casually in his plaid shirt',
    title: 'Always Keeping It Real',
    moment: 'Candid Frame · Pure Authenticity',
    category: 'Brotherhood',
    story:
      'Never pretending, never changing for the crowd — Ravi stays true to his roots and reminds everyone around him what real character looks like.',
    objectPosition: 'object-top',
    bentoSpan: 'md:col-span-2 md:row-span-1',
  },
];

export const HEARTFELT_QUOTES: HeartfeltQuote[] = [
  {
    id: 'q1',
    text: 'True friendship is not about who has known you the longest; it is about the one who walked into your life, stood firm when days grew heavy, and never once let go. Ravi, you are that rare kind of friend.',
    subtitle: 'For a brotherhood that never fades',
    theme: 'Loyalty',
  },
  {
    id: 'q2',
    text: 'May the year ahead return to you every ounce of kindness, patience, and quiet strength you have poured into the people fortunate enough to call you a friend.',
    subtitle: 'A blessing for the coming chapter',
    theme: 'Blessing',
  },
  {
    id: 'q3',
    text: 'Some people brighten a room simply by entering it; others steady the whole world around them just by being themselves. Happy Birthday, Ravi — thank you for being our anchor and our joy.',
    subtitle: 'Celebrating who you are',
    theme: 'Gratitude',
  },
  {
    id: 'q4',
    text: 'Years will pass, cities may change, and schedules will grow busy, yet the laughter we have shared will remain a home we can always return to. Keep shining, brother.',
    subtitle: 'Memories that outlast time',
    theme: 'Memories',
  },
  {
    id: 'q5',
    text: 'On your birthday, I hope you pause long enough to see yourself the way your friends see you: resilient, deeply generous, effortlessly genuine, and worthy of every dream you carry.',
    subtitle: 'See your own light',
    theme: 'Pride',
  },
  {
    id: 'q6',
    text: 'The richest wealth in life is never counted in possessions—it is counted in the hand that steadies you without being asked. Thank you for always being there, Ravi Kumar Chaursiya.',
    subtitle: 'Unspoken support',
    theme: 'Brotherhood',
  },
  {
    id: 'q7',
    text: 'May every morning of this new year bring you peace in your heart, clarity in your steps, laughter at your table, and victories you worked so quietly to earn.',
    subtitle: 'Wishes for the year ahead',
    theme: 'New Year of Life',
  },
  {
    id: 'q8',
    text: 'Here is to the late-night talks, the shared smiles, the unspoken understanding, and every milestone waiting just around the corner. December 14 is yours to celebrate, Ravi!',
    subtitle: 'Countdown to your day',
    theme: 'Celebration',
  },
];

export const BROTHERHOOD_CHAPTERS: BrotherhoodChapter[] = [
  {
    number: '01.',
    title: 'The Friend Who Always Shows Up',
    description:
      'Whether it is an unplanned evening hangout or a moment when honest advice matters most, Ravi never hesitates to stand up for the people he cares about.',
  },
  {
    number: '02.',
    title: 'Quiet Strength & Effortless Grace',
    description:
      'Never loud for attention, always composed and dependable — the kind of grounded presence that earns respect without ever demanding it.',
  },
  {
    number: '03.',
    title: 'Making Ordinary Days Unforgettable',
    description:
      'From inside jokes to heartfelt conversations, every memory in this gallery holds a piece of the warmth and brotherhood Ravi brings wherever he goes.',
  },
];
