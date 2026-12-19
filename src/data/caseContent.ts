export interface ReasonPage {
  id: string;
  number: string;
  kicker: string;
  title: string;
  body: string;
  closingLine: string;
  image: {
    src: string;
    alt: string;
    caption: string;
    objectPositionClass: string;
  };
}

export interface PersonalizationConfig {
  herName: string;
  myName: string;
  customNote: string;
}

export const DEFAULT_PERSONALIZATION: PersonalizationConfig = {
  herName: 'My Love',
  myName: 'Yours Truly',
  customNote:
    'I made this quiet little space to tell you honestly all the reasons why I love you—one page at a time, straight from my heart.',
};

export const HERO_IMAGE = {
  src: '/assets/aistudio/WhatsApp_Image_2026-11-22_at_3.38.12_PM_0aa430ed.jpeg',
  alt: 'Portrait in traditional lilac Baju Melayu and woven songket sampin in warm afternoon sunlight',
  caption: 'Dressed properly and speaking straight from the heart.',
};

export const REASON_PAGES: ReasonPage[] = [
  {
    id: 'heal-together',
    number: '01',
    kicker: 'First Reason',
    title: 'To heal you through everything you are going through, because I never want you to feel alone.',
    body: 'Whatever weight you have been carrying, you do not have to hold it by yourself anymore. I want to be the safe, steady place where you can breathe, rest, and feel understood.',
    closingLine: 'You will never have to walk through hard days by yourself.',
    image: {
      src: '/assets/aistudio/IMG_1478_59a13558.jpeg',
      alt: 'Warm candid moment in the car gently looking after a little child',
      caption: 'Gentle, steady care—always here to look out for you.',
      objectPositionClass: 'object-[50%_35%]',
    },
  },
  {
    id: 'happiest-girl',
    number: '02',
    kicker: 'Second Reason',
    title: 'To make you the happiest girl on earth.',
    body: 'Not just on special occasions, but in the small ordinary hours—turning quiet afternoons, long weeks, and everyday moments into reasons for you to smile.',
    closingLine: 'Every effort I make is toward your happiness.',
    image: {
      src: '/assets/aistudio/IMG_2284_5f7beff2.jpeg',
      alt: 'Close-up selfie holding an adorable blue-eyed cream kitten',
      caption: 'Sharing all the soft, joyful little moments together.',
      objectPositionClass: 'object-[50%_40%]',
    },
  },
  {
    id: 'feel-loved',
    number: '03',
    kicker: 'Third Reason',
    title: 'To make you feel deeply and genuinely loved.',
    body: 'In the way I listen when you speak, the patience I give you, and the quiet consistency of showing up—so you never have to doubt how cared for you are.',
    closingLine: 'Loved clearly, gently, and without hesitation.',
    image: {
      src: '/assets/aistudio/IMG_7168_f7ac8028.jpeg',
      alt: 'Evening portrait in a black coat with a pocket-watch pendant necklace',
      caption: 'Always showing up for you, looking my best for you.',
      objectPositionClass: 'object-[50%_45%]',
    },
  },
  {
    id: 'silent-struggles',
    number: '04',
    kicker: 'Fourth Reason',
    title: 'To help you through your silent struggles.',
    body: 'Even on the days when you cannot find the words for what hurts, I want to notice the quiet battles you keep to yourself and gently help carry what feels heavy.',
    closingLine: 'You do not have to pretend you are okay around me.',
    image: {
      src: '/assets/aistudio/IMG_0164_7f3181d8.jpeg',
      alt: 'Candid selfie in a black zip jacket inside a parking garage',
      caption: 'On my way to you whenever things feel heavy.',
      objectPositionClass: 'object-[50%_30%]',
    },
  },
  {
    id: 'become-happy',
    number: '05',
    kicker: 'Fifth Reason',
    title: 'To help you become genuinely happy.',
    body: 'At your own pace, one gentle day at a time. I want to protect your peace, encourage your heart, and stand beside you as brightness slowly returns to everything you do.',
    closingLine: 'Your peace and healing come first, always.',
    image: {
      src: '/assets/aistudio/315C7F60-A3DC-4763-AA86-CB1247316249_5baab0bd.jpeg',
      alt: 'Mirror photo at the barbershop wearing a green sweatshirt',
      caption: 'Taking care of myself so I can always take care of you.',
      objectPositionClass: 'object-[50%_45%]',
    },
  },
  {
    id: 'see-you-happy',
    number: '06',
    kicker: 'Sixth & Final Reason',
    title: 'I just want to see you happy.',
    body: 'More than anything else, there is no complicated reason behind this. Seeing you peaceful, smiling, and truly happy is everything I could ever ask for.',
    closingLine: 'That is all I want—just to see you happy.',
    image: {
      src: '/assets/aistudio/IMG_8348_6d86a907.jpeg',
      alt: 'Mirror reflection framed by an ornate vintage gold scroll mirror',
      caption: 'Simply wanting the very best for your heart.',
      objectPositionClass: 'object-[35%_55%]',
    },
  },
];
