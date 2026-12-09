// Single source of truth for client facts. Anything marked TODO is a placeholder to confirm with Samantha before launch.

export const BRAND = 'Samantha Joe Fitness'
export const BRAND_SHORT = 'SJF'
export const OWNER = 'Samantha Joe'
export const OWNER_SHORT = 'Sam'
export const TAGLINE = 'Strong looks different on everyone.'
export const SITE_URL = 'https://www.samanthajoefitness.com' // TODO: confirm final domain + who owns it (currently WordPress.com)
export const EMAIL = 'samanthajoefitness@gmail.com' // TODO: she plans samantha@samanthajoefitness.com once custom email is set up
export const PHONE = '226-378-9199'
export const PHONE_HREF = 'tel:+12263789199'
export const GYM = 'DeMelo Fitness'
export const ADDRESS = '275 Colborne Street, London, Ontario' // TODO: add postal code
export const HOME_BASE = 'London, Ontario'
export const INSTAGRAM = 'https://www.instagram.com/samanthajoefitness/'
export const SOCIAL: { name: string; href: string }[] = [
  { name: 'Instagram', href: INSTAGRAM },
  { name: 'Facebook', href: 'https://www.facebook.com/samantha.farquhar.56' }, // from the old site; TODO: confirm (personal profile, not a business page)
]
// GoHighLevel form: paste the form ID here when the embed code arrives. Empty = native form that emails the studio.
export const GHL_FORM_ID = 'nC9kqGsYZLzZqCa9JT3e' // "Apply for Coaching" in the Samantha Joe Fitness GHL sub-account
// Every light-blue button on the site goes here. TODO: swap for the GoHighLevel booking calendar link when it exists.
export const BOOK_HREF = '/apply'
export const BOOK_LABEL = 'Book a Free Call'
export const GHL_FORM_NAME = 'Apply for Coaching'
export const CHALLENGE_NAME = 'The New Year Lock-In' // TODO: confirm name (taken from the "Challenge Summary for Marketing" file title)
export const CHALLENGE_START = 'January 1, 2027'
export const CHALLENGE_PRICE = '$697' // regular price (Sam, Dec 2026)
export const CHALLENGE_PRICE_EARLY = '$597' // launch price for the January 1 start
export const CHALLENGE_PLAN = '3 payments of $199' // second option, same $597 total (Sam's idea)

export const PROMO_LINES = [
  'Strong looks different on everyone.',
  'Bold. Warm. Real.',
  `12-Week ${CHALLENGE_NAME} starts ${CHALLENGE_START}`,
  'Apply for your free game plan call',
]

export type Service = {
  slug: string
  name: string
  short: string
  headline: string
  who: string
  how: string
  includes: string[]
  cadence: string
  price: string
  cta: string
  ctaHref: string
  image: string
  pos?: string
  faqs: { q: string; a: string }[]
}

export const SERVICES: Service[] = [
  {
    slug: 'personal-training',
    name: 'In-Person Personal Training',
    short: 'Hands-on 1:1 coaching at DeMelo Fitness in London, with a program and nutrition plan written for you.',
    headline: 'Hands-on coaching, every rep.',
    who: 'Anyone who wants real coaching and accountability: beginners who feel intimidated in the gym, women who want strength, shape and confidence, people training around achy joints, and experienced lifters stuck on a plateau.',
    how: 'Your first session starts with a movement assessment. After that, a typical session runs warm-up and mobility prep, main compound lifts, accessory work with supersets, then a core and conditioning finisher. Form is coached on every rep, weights are tracked, and the load is adjusted to how you feel that day.',
    includes: ['Movement assessment in your first session', '55 to 60 minute sessions, 2, 3 or 4 times a week', 'Custom training program and nutrition guidance', 'Grocery list and supplement plan', 'Weekly check-ins with voice note feedback', 'Discounted 24/7 DeMelo Fitness membership', 'Access to the SJF client community'],
    cadence: '55 to 60 minute sessions · 2 to 4 times a week · 3-month packages',
    price: 'From $90 per session (12-month commitment drops it to $80). Packages run 3 months.',
    cta: 'Apply for in-person coaching',
    ctaHref: '/apply',
    image: '/images/sam-demelo.jpg',
    pos: 'center 28%',
    faqs: [
      { q: 'What happens in my first session?', a: 'Your first session includes a movement assessment so your program starts from how you actually move. From there we get into your first workout.' },
      { q: 'How long do clients stay?', a: 'Most of the current roster has trained with Sam for one to six years. Packages run 3 months, and many clients simply keep renewing.' },
      { q: 'Is the gym busy or intimidating?', a: 'No. DeMelo Fitness is a private studio that is never crowded, with top-of-the-line equipment and a supportive community.' },
    ],
  },
  {
    slug: 'partner-training',
    name: 'Partner & Semi-Private Training',
    short: 'Train with a friend, partner or small group for $60 per person per session.',
    headline: 'Bring your people.',
    who: 'Friends, couples and training partners who want coached sessions together, and anyone who stays more consistent when someone is counting on them.',
    how: 'Same coaching, same studio, shared session. Your coach scales the program for each person so everyone is challenged at their own level.',
    includes: ['Coached semi-private sessions at DeMelo Fitness', 'Programming scaled to each person', 'Shared accountability', 'Small groups available on request'],
    cadence: 'Booked together · same session lengths as 1:1',
    price: '$60 per person per session',
    cta: 'Ask about partner training',
    ctaHref: '/apply',
    image: '/images/sam-demelo.jpg',
    pos: 'center 28%',
    faqs: [
      { q: 'Can I train with a friend or partner?', a: 'Yes. Partner and semi-private training is $60 per person per session.' },
      { q: 'Do men train here too?', a: 'Yes. Sam also coaches men one-to-one, training partners and small groups.' },
    ],
  },
  {
    slug: 'online-coaching',
    name: 'Online Coaching',
    short: 'Coaching, not just a program: weekly lessons, voice note feedback, a monthly 1:1 call and a community. Train anywhere.',
    headline: 'Coaching that goes where you go.',
    who: 'Busy professionals and moms who train at a gym or at home, want accountability and simplicity, and want to learn the why so they can keep going on their own. Built for clients anywhere in Canada and worldwide.',
    how: 'You train on your own with Sam’s program. Each Monday a lesson drops on mindset, habits, nutrition or training. You check in weekly and get personal voice note feedback, and once a month you have a 1:1 video call. Change is an identity shift, not a motivation problem, so the system does the heavy lifting.',
    includes: ['Custom training program (gym or home)', 'Nutrition plan with calorie and macro targets', 'A lesson every Monday: mindset, habits, nutrition, training', 'Weekly check-in with personal voice note feedback', 'Monthly 1:1 video call', 'Support by text and the coaching app', 'Private SJF client community', 'Pause up to 4 weeks for travel or illness'],
    cadence: '12-week coaching curriculum',
    price: '$300 + tax per month, or $999 one-time for 12 weeks', // TODO: confirm with Sam; 3 months at $300 is $900, so the old "save $200" didn't add up
    cta: 'Apply for online coaching',
    ctaHref: '/apply',
    image: '/images/sam-portrait.jpg',
    pos: 'center 15%',
    faqs: [
      { q: 'What if I miss a check-in?', a: 'Feedback picks up the next week. Check-ins are your responsibility, which is part of owning your habits.' },
      { q: 'Can I pause if I travel or get sick?', a: 'Yes. You can pause for up to 4 weeks total. There are no refunds, and on a payment plan you can stop future payments with notice.' },
      { q: 'Do you offer payment plans?', a: 'Yes. Pay in full up front, or bi-weekly or monthly.' },
    ],
  },
  {
    slug: 'hybrid-coaching',
    name: 'Hybrid Coaching',
    short: '12 weeks of online coaching plus 6 in-person sessions at DeMelo Fitness.',
    headline: 'The best of both.',
    who: 'London-area clients who want the full online coaching system plus hands-on sessions with Sam to dial in form and technique.',
    how: 'You get everything in online coaching for 12 weeks, plus six in-person sessions at DeMelo Fitness, starting with a movement assessment.',
    includes: ['Everything in Online Coaching for 12 weeks', '6 in-person sessions at DeMelo Fitness', 'Movement assessment', 'Form coaching you can take home'],
    cadence: '12 weeks online · 6 in-person sessions',
    price: '$1,350 + tax for 12 weeks',
    cta: 'Apply for hybrid coaching',
    ctaHref: '/apply',
    image: '/images/sam-bar.jpg',
    pos: 'center 30%',
    faqs: [
      { q: 'What is the difference between in-person, online and hybrid?', a: 'In person, Sam coaches every session at DeMelo. Online, you train on your own with her program, weekly lessons, weekly check-ins and a monthly call. Hybrid is 6 in-person sessions plus 12 weeks online.' },
    ],
  },
  {
    slug: 'fascial-stretch-therapy',
    name: 'Fascial Stretch Therapy',
    short: 'Assisted stretching on a massage table to open the joints, ease stiffness and restore movement.',
    headline: 'Feel looser. Move better.',
    who: 'People with tight hips, low back, neck or shoulders, desk workers, lifters and active people who want better mobility and recovery, and anyone with limited range of motion or general stiffness.',
    how: 'You lie on a massage table fully clothed while Sam moves you through the stretches. Gentle traction opens up the joint, slow wave-like movements and contract-relax stretches are timed with your breathing, and the whole chain of tissue around a joint is worked, not just one muscle. It should never cause pain. Most people find it relaxing and leave feeling lighter and looser.',
    includes: ['30 or 60 minute treatments', 'Assisted stretching with gentle traction', 'Whole-chain approach to each joint', 'Receipts with HST number on request'],
    cadence: 'Once or twice a month for noticeable, lasting results',
    price: 'Packages in progress, ask Sam for current rates',
    cta: 'Ask about FST',
    ctaHref: '/apply',
    image: '/images/sam-portrait.jpg',
    pos: 'center 15%',
    faqs: [
      { q: 'Does it hurt?', a: 'It should never cause pain. Most people find it relaxing and leave feeling lighter and looser.' },
      { q: 'Is Fascial Stretch Therapy covered by insurance?', a: 'Most extended health plans only reimburse regulated providers such as RMTs and physiotherapists, so FST from a trainer often is not claimable. Some health spending accounts are more flexible. Receipts with an HST number can be issued either way.' },
      { q: 'Who should not get it?', a: 'Standard cautions apply: acute injuries, recent surgery or fractures, blood clots, severe osteoporosis, unstable or very loose joints, infection or fever, and uncontrolled high blood pressure. Pregnancy or other medical conditions need a doctor’s OK first.' },
      { q: 'How many sessions do I need?', a: 'Results are immediate but need consistency to maintain. Once or twice a month is recommended, alongside regular body maintenance like solo stretching.' },
    ],
  },
  {
    slug: 'nutrition-coaching',
    name: 'Nutrition Coaching',
    short: 'A custom plan built from foods you actually enjoy, with a step down from tracking to intuitive eating.',
    headline: 'Eat what you love. Still get results.',
    who: 'Anyone tired of noise online who wants simple structure: the same meals each day, protein at every meal, and a plan that handles weekends and eating out.',
    how: 'You get your calorie and macro targets from week 1, a grocery list and food swap list so you can change meals without starting over, and a supplement plan. Then you step down from full tracking to intuitive eating. Do not want to track? Sam will teach you proper portions.',
    includes: ['Custom nutrition plan from week 1', 'Calorie and macro targets', 'Grocery list and food swap list', 'Supplement plan', 'Macros Made Simple and the SJF Client Nutrition Guide', 'MyFitnessPal setup', 'Weekly review and adjustments'],
    cadence: 'Bundled with training and coaching',
    price: 'Included with coaching. Nutrition-only plan: $99 (or $150 with a training plan).',
    cta: 'Apply for coaching',
    ctaHref: '/apply',
    image: '/images/sam-portrait.jpg',
    pos: 'center 15%',
    faqs: [
      { q: 'Do I have to track macros?', a: 'No, but it is encouraged to learn what your body needs. You get targets and a nutrition plan, then step down from full tracking to intuitive eating. Do not want to track? Sam will teach you proper portions.' },
      { q: 'Do I have to give up foods I love, or drinking?', a: 'No. Your plan is built around foods you enjoy, and weekends and eating out are planned for. Limiting alcohol is advised for better results but not cut out.' },
      { q: 'Do I need supplements?', a: 'No.' },
    ],
  },
  {
    slug: 'custom-programs',
    name: 'Training & Nutrition Plans',
    short: 'Just the plan: a custom training program or nutrition plan, written by Sam.',
    headline: 'Just need the plan?',
    who: 'Self-directed people who want a professionally written program or nutrition plan without ongoing coaching.',
    how: 'Sam writes your program or your nutrition plan herself, built around your goal, schedule and the foods you enjoy.',
    includes: ['Custom training program', 'Custom nutrition plan', 'Written by Sam, not a template'],
    cadence: 'One-time plan',
    price: '$99 for training or nutrition, or $150 for both',
    cta: 'Order a plan',
    ctaHref: '/apply',
    image: '/images/sam-bar.jpg',
    pos: 'center 30%',
    faqs: [
      { q: 'Is a plan the same as coaching?', a: 'No. Coaching adds weekly lessons, check-ins with feedback, a monthly call and the community. A plan is the written program and/or nutrition plan only.' },
    ],
  },
  {
    slug: 'workshops',
    name: 'Workshops: Cheeked Up on a Sunday',
    short: 'The glute and lower body workshop. More rounds are coming.',
    headline: 'Cheeked Up on a Sunday.',
    who: 'Anyone who wants to learn how to train glutes and lower body properly, in a fun group setting in London.',
    how: 'A hands-on group workshop focused on glute and lower body training, technique and programming. Watch Instagram and the blog for the next round.',
    includes: ['Hands-on glute and lower body coaching', 'Technique and programming you can repeat', 'Small group in London'],
    cadence: 'Periodic rounds',
    price: '$210 + tax (workshop payments are non-refundable)',
    cta: 'Ask about the next round',
    ctaHref: '/contact',
    image: '/images/sam-demelo.jpg',
    pos: 'center 28%',
    faqs: [
      { q: 'When is the next workshop?', a: 'More rounds are planned. Contact Sam or follow @samanthajoefitness on Instagram for dates.' },
    ],
  },
]
export const serviceBySlug = (s: string) => SERVICES.find((x) => x.slug === s)

export const STATS = [
  { v: '15+', l: 'years in the gym' },
  { v: '10+', l: 'years coaching' },
  { v: '1-6', l: 'years: how long most clients stay' },
  { v: '2nd', l: 'Figure Athlete, King Kong 2023' },
]

export const DIFFERENT = [
  { t: 'Coaching, not just a program', d: 'Weekly lessons on mindset, habits, nutrition and training, a weekly check-in with personal voice notes, a monthly 1:1 video call and a client community.' },
  { t: 'Competitor knowledge, without the extremes', d: 'Fifteen years of CrossFit, powerlifting and bodybuilding. Sam kept the discipline and the knowledge and dropped the rules that cost her a life.' },
  { t: 'Written by Sam. Every plan.', d: 'Every program and nutrition plan is written by Sam herself, built around foods you actually enjoy.' },
  { t: 'You learn the why', d: 'So you can keep going on your own. Habits beat motivation, and training adjusts to how you feel each day.' },
]

export const CREDENTIALS = [
  { n: 'DTS Level 1', by: 'Darby Training Systems', d: 'Assessment to program design to coaching and execution.' },
  { n: 'Certified Personal Trainer', by: 'ISSA (International Sports Sciences Association)', d: '' },
  { n: 'DTS FST Level 1', by: 'Darby Training Systems', d: 'Fascial Stretch Therapy.' },
  { n: 'CPR / First Aid', by: '', d: '' },
  { n: 'Firefighter Level 1 & 2', by: 'FESTI', d: 'Training.' },
]

export const SPECIALTIES = [
  'Nutrition coaching',
  'Corrective and injury-conscious training, drawing on Dr. Stuart McGill’s spine principles (hip, shoulder and low back friendly programming)',
  'Glute and lower body programming',
  'Competition prep, peak week and reverse dieting (coached Maria through two natural bikini preps)',
  'Mindset and habit coaching',
]

// image: null shows an initial until that coach sends a real photo (Sam's photos were standing in before).
export const TEAM: { slug: string; name: string; role: string; image: string | null; pos: string; bio: string }[] = [
  { slug: 'samantha', name: 'Samantha Joe', role: 'Founder & Head Coach', image: '/images/sam-portrait.jpg', pos: 'center 20%', bio: 'Samantha has been in the gym for 15 years and coaching for 10. She keeps a limited roster of long-term clients and coaches the online programs.' },
  { slug: 'maria', name: 'Maria', role: 'Personal Trainer', image: null, pos: 'center', bio: 'Maria takes on new in-person clients at DeMelo Fitness. Sam coached her through two natural bikini competition preps, peak week and a reverse diet.' }, // TODO: Maria's bio, photo, certifications and last name,
  { slug: 'krystal', name: 'Krystal', role: 'Personal Trainer · joining in the new year', image: null, pos: 'center', bio: 'Krystal joins the SJF team in January 2027.' }, // TODO: Krystal's bio, photo and certifications,
]

export const TESTIMONIALS = [
  { name: 'Josh DeMelo', role: 'Gym owner & industry expert, DeMelo Fitness', quote: 'Sam has been with DeMelo Fitness since 2022, and honestly, we couldn’t imagine the place without her. From day one, she has brought a ton of knowledge, great energy, and a genuinely positive vibe that makes everyone, clients and staff, feel comfortable and motivated. She’s got a real talent for connecting with people and working with all types of clients, from total beginners to seasoned lifters.' },
]

export type NavGroup = { label: string; href?: string; items: { label: string; href: string; desc?: string }[] }
export const NAV: NavGroup[] = [
  { label: 'Coaching', items: [
    { label: 'In-Person Training', href: '/services/personal-training', desc: '1:1 at DeMelo Fitness, London' },
    { label: 'Online Coaching', href: '/services/online-coaching', desc: 'Train anywhere, coached weekly' },
    { label: 'Hybrid Coaching', href: '/services/hybrid-coaching', desc: '12 weeks online + 6 sessions in person' },
    { label: 'Partner Training', href: '/services/partner-training', desc: 'Train with a friend or partner' },
    { label: 'Nutrition Coaching', href: '/services/nutrition-coaching', desc: 'Built around foods you enjoy' },
    { label: 'Training & Nutrition Plans', href: '/services/custom-programs', desc: 'Just the plan' },
    { label: 'All services', href: '/services' },
  ] },
  { label: '12-Week Challenge', href: '/challenge', items: [] },
  { label: 'Fascial Stretch', href: '/services/fascial-stretch-therapy', items: [] },
  { label: 'About', items: [
    { label: 'Meet Samantha', href: '/about', desc: 'The ex-bodybuilder turned life-liver' },
    { label: 'The Team', href: '/about/team', desc: 'Sam, Maria and Krystal' },
    { label: 'Credentials', href: '/about/credentials' },
    { label: 'Philosophy', href: '/about/philosophy', desc: 'Habits over motivation' },
    { label: 'The Studio', href: '/about/studio', desc: 'DeMelo Fitness, London' },
  ] },
]
export const UTILITY_LEFT = [{ label: 'Contact Us', href: '/contact' }, { label: 'Our Blog', href: '/blog' }, { label: 'Results', href: '/results' }]
export const UTILITY_RIGHT = [{ label: 'Service Areas', href: '/service-areas' }, { label: 'FAQ', href: '/faq' }]

export const FOOTER_COLUMNS = [
  { title: 'Coaching', links: SERVICES.slice(0, 5).map((s) => ({ label: s.name, href: `/services/${s.slug}` })).concat([{ label: '12-Week Challenge', href: '/challenge' }]) },
  { title: 'More services', links: SERVICES.slice(5).map((s) => ({ label: s.name, href: `/services/${s.slug}` })) },
  { title: 'About', links: [{ label: 'Meet Samantha', href: '/about' }, { label: 'The Team', href: '/about/team' }, { label: 'Credentials', href: '/about/credentials' }, { label: 'Philosophy', href: '/about/philosophy' }, { label: 'The Studio', href: '/about/studio' }, { label: 'Results', href: '/results' }] },
  { title: 'Help', links: [{ label: 'Apply for coaching', href: '/apply' }, { label: 'Contact', href: '/contact' }, { label: 'Blog', href: '/blog' }, { label: 'FAQ', href: '/faq' }, { label: 'Service Areas', href: '/service-areas' }] },
]
