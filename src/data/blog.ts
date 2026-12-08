// DRAFT copy built from Sam's own questionnaire answers (myths she corrects, FAQs, philosophy). Sam to review before publishing.
// General fitness education only, not medical advice.

export type Block = { h?: string; p?: string[]; ul?: string[]; ol?: string[] }
export type Post = {
  slug: string; title: string; excerpt: string; category: string; date: string; readMin: number
  image: string; pos: string; author: string; body: Block[]; faqs: { q: string; a: string }[]; related: string[]
}
export const fmtDate = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })
const A = 'Samantha Joe'
const P = { portrait: '/images/sam-portrait.jpg', demelo: '/images/sam-demelo.jpg', frankie: '/images/sam-frankie.jpg', bar: '/images/sam-bar.jpg' }

export const POSTS: Post[] = [
  {
    slug: 'can-you-spot-reduce-belly-fat', title: 'Can You Spot-Reduce Belly Fat? Why Endless Ab Work Is Not the Answer',
    excerpt: 'A flatter stomach comes from fat loss, protein, training and daily steps, not from thousands of crunches.',
    category: 'Training', date: '2026-12-05', readMin: 5, image: P.bar, pos: 'center 25%', author: A, related: ['scale-went-up-did-i-gain-fat', 'build-muscle-and-lose-fat-at-the-same-time'],
    body: [
      { p: ['It is the most common request I hear: “I just want to tone my stomach.” The honest answer is that your body decides where fat comes off, and no single exercise gets to choose.'] },
      { h: 'What actually flattens your stomach', ul: ['A modest calorie deficit held consistently over time.', 'Enough protein at every meal to protect and build muscle.', 'Strength training for the whole body, not just your core.', 'Daily steps, which add up without adding stress.'] },
      { h: 'So what are abs good for?', p: ['Core training builds strength and a stable spine, and it helps every other lift feel better. It just will not burn the fat that sits on top of it.'] },
      { h: 'What to do instead', p: ['Pick a plan you can follow for months, train hard two to four days a week, eat protein at every meal and move daily. Check your progress with photos and measurements, not just the scale.'] },
    ],
    faqs: [{ q: 'Do crunches burn belly fat?', a: 'No. Fat loss happens across the whole body. Crunches strengthen the muscles underneath but do not remove fat from your stomach.' }],
  },
  {
    slug: 'scale-went-up-did-i-gain-fat', title: 'The Scale Went Up. Did I Gain Fat?',
    excerpt: 'Weight swings with water, sodium, your cycle and alcohol. Watch the trend, not the day.',
    category: 'Nutrition', date: '2026-12-02', readMin: 4, image: P.portrait, pos: 'center 20%', author: A, related: ['same-weight-no-progress', 'can-you-spot-reduce-belly-fat'],
    body: [
      { p: ['You stepped on the scale and it is up two pounds. Before you panic: that number is almost never fat.'] },
      { h: 'Why the scale jumps', ul: ['Water retention from a salty dinner or a hard training day.', 'Your menstrual cycle, which can swing weight by several pounds.', 'Alcohol, which causes your body to hold water.', 'Food still moving through your system.'] },
      { h: 'Watch the trend', p: ['Weigh yourself at the same time under the same conditions, and look at the weekly average rather than any single day. A trend over two to three weeks tells the real story.'] },
      { h: 'Use more than one tool', p: ['Pair the scale with weekly progress photos, measurements and the weights you lift. Those show the changes the scale does not.'] },
    ],
    faqs: [{ q: 'How often should I weigh myself?', a: 'Many people do best weighing several mornings a week and watching the average. In coaching, your weekly check-in covers weight, photos, nutrition, training, sleep, stress and wins.' }],
  },
  {
    slug: 'same-weight-no-progress', title: 'Same Weight, No Progress? Not So Fast',
    excerpt: 'Photos and measurements can show change the scale never will. Here is how body recomposition works.',
    category: 'Training', date: '2026-11-28', readMin: 4, image: P.demelo, pos: 'center 30%', author: A, related: ['build-muscle-and-lose-fat-at-the-same-time', 'scale-went-up-did-i-gain-fat'],
    body: [
      { p: ['If you are training and eating well and the number on the scale has not moved, that does not mean nothing is happening.'] },
      { h: 'What recomposition looks like', p: ['When you replace body fat with earned muscle, your weight can stay the same while your shape changes: more definition, more curves, clothes fitting differently. Muscle is denser than fat, so it takes up less space.'] },
      { h: 'How to track it', ul: ['Weekly progress photos in the same light and pose.', 'Measurements: waist, hips, thighs, arms.', 'Strength numbers: are your weights going up?', 'How your clothes fit.'] },
      { h: 'A real example', p: ['In Sam’s first online challenge, the winner lost 5 lbs and had noticeable changes in her body, a great example of recomposition. Individual results vary with effort and consistency.'] },
    ],
    faqs: [{ q: 'What results can I expect in 12 weeks?', a: 'With consistent effort many people see 5 to 10+ lbs of weight loss, body recomposition, improved confidence and visible strength. Results vary based on your effort.' }],
  },
  {
    slug: 'build-muscle-and-lose-fat-at-the-same-time', title: 'Do You Have to Bulk or Cut to Change Your Body?',
    excerpt: 'You can build muscle and lose fat at the same time, especially if you are newer to lifting or returning after a break.',
    category: 'Training', date: '2026-11-24', readMin: 5, image: P.bar, pos: 'center 20%', author: A, related: ['same-weight-no-progress', 'will-lifting-make-women-bulky'],
    body: [
      { p: ['Bulk. Cut. Maintain. Online, it can feel like you need to pick one phase and suffer through it. You do not have to.'] },
      { h: 'The recipe', ul: ['Progressive strength training: gradually add weight or reps.', 'High enough protein to support muscle.', 'Calories near maintenance or a small deficit.', 'Sleep, steps and recovery.'] },
      { h: 'Who this works best for', p: ['Beginners, people coming back after time off, and anyone who has been under-eating or under-lifting. Experienced lifters can still recomp, it just moves more slowly.'] },
      { h: 'When a dedicated phase makes sense', p: ['Competitors and lifters chasing a specific goal may benefit from a dedicated cut or build. For most people looking for shape, strength and confidence, recomposition is the smarter place to start.'] },
    ],
    faqs: [{ q: 'Will I lose muscle if I am in a deficit?', a: 'Not if you keep lifting and eat enough protein. Strength training tells your body to hold on to muscle while it uses stored fat.' }],
  },
  {
    slug: 'will-lifting-make-women-bulky', title: 'Will Lifting Make Women Bulky?',
    excerpt: 'No. Lifting builds curves and shape, helps you burn more, and women do not have the testosterone to get huge without steroids.',
    category: 'Training', date: '2026-11-20', readMin: 4, image: P.portrait, pos: 'center 18%', author: A, related: ['build-muscle-and-lose-fat-at-the-same-time', 'strength-training-in-perimenopause-and-menopause'],
    body: [
      { p: ['It might be the oldest myth in fitness, and I am still correcting it every week.'] },
      { h: 'The truth about “bulky”', p: ['Women do not have the testosterone men do to get that large without steroids. What lifting does create is shape: rounder shoulders, a stronger back, glutes and legs with definition, and the curves most women say they want.'] },
      { h: 'Muscle is a metabolic bonus', p: ['The more muscle you carry, the more calories you burn at rest and the more you can eat while staying lean. Muscle is not the enemy of a lean body, it is the engine.'] },
      { h: 'Start with the basics', p: ['Compound lifts, good form, progressive overload. Our private studio is never crowded, so beginners can learn without feeling watched.'] },
    ],
    faqs: [{ q: 'I am a beginner. Where do I start?', a: 'Apply for a free game plan call. Sam starts every in-person client with a movement assessment and builds from the basics.' }],
  },
  {
    slug: 'motivation-vs-systems', title: 'You Do Not Need More Motivation. You Need a System.',
    excerpt: 'Motivation comes and goes. Systems and habits carry you. Becoming HER is a system, not a mood.',
    category: 'Mindset', date: '2026-11-16', readMin: 5, image: P.demelo, pos: 'center 25%', author: A, related: ['do-you-have-to-track-macros', 'does-intermittent-fasting-work'],
    body: [
      { p: ['For years I lived by rules and said no to a lot of life. Now I am an ex-bodybuilder turned life-liver, and the biggest lesson is that discipline is not about willpower. It is about design.'] },
      { h: 'Change is an identity shift', p: ['The women I coach rarely lack motivation. They lack a system that fits the life they actually have: busy careers, kids, perimenopause, travel. When you build the system, showing up stops being a decision you make every morning.'] },
      { h: 'Four habits that carry you', ol: ['Book your training like a meeting you cannot move.', 'Plan the same meals most days, with protein at every one.', 'Check in weekly: weight, photos, nutrition, training, sleep, stress and wins.', 'Plan for weekends and eating out so one dinner does not derail a week.'] },
      { h: 'Own your check-ins', p: ['Accountability works when you own it. Your coach is there to guide and adjust, not to chase you.'] },
    ],
    faqs: [{ q: 'What if I fall off track?', a: 'Pick up the next day or the next check-in. A system is built to survive imperfect weeks.' }],
  },
  {
    slug: 'does-intermittent-fasting-work', title: 'Is Fasting Magic?',
    excerpt: 'Fasting only works because it puts you in a calorie deficit. Here is how to decide whether it fits you.',
    category: 'Nutrition', date: '2026-11-12', readMin: 4, image: P.bar, pos: 'center 30%', author: A, related: ['do-you-have-to-track-macros', 'motivation-vs-systems'],
    body: [
      { p: ['Fasting is everywhere. People swear by it, and some do get results. But there is no metabolic magic going on.'] },
      { h: 'What fasting really does', p: ['It makes it easier for some people to eat fewer calories, and that calorie deficit is what drives fat loss. If you eat the same total calories across an eight-hour window or a twelve-hour window, the result is similar.'] },
      { h: 'When it can help', p: ['If you simply are not hungry in the morning and like a compact eating window, fasting can be a simple structure.'] },
      { h: 'When it does not', p: ['If it leaves you shaky, binge-prone or underfed at training, or conflicts with a plan that includes protein every three to four hours, choose a structure that supports your training instead.'] },
    ],
    faqs: [{ q: 'How often should I eat?', a: 'SJF nutrition plans use simple structure: the same meals each day, eating every 3 to 4 hours, with protein at every meal.' }],
  },
  {
    slug: 'do-you-have-to-track-macros', title: 'Do You Have to Track Macros?',
    excerpt: 'No. But learning your numbers gets results faster. Here is how to step down from tracking to intuitive eating.',
    category: 'Nutrition', date: '2026-11-08', readMin: 5, image: P.portrait, pos: 'center 20%', author: A, related: ['does-intermittent-fasting-work', 'motivation-vs-systems'],
    body: [
      { p: ['Tracking is a tool, not a life sentence. The goal is to learn what your body needs, then rely less on the app over time.'] },
      { h: 'Why start with numbers', p: ['Tracking removes the guesswork. For a few weeks it teaches you what a portion looks like, how much protein you are really eating and where the hidden calories live.'] },
      { h: 'The step-down', ol: ['Start with calorie and macro targets and track everything.', 'Learn your usual meals and repeat them.', 'Move to tracking only protein, then check in on portions.', 'Eat intuitively using the habits you built.'] },
      { h: 'Do not want to track?', p: ['Sam teaches proper portions, so you can get there without logging every bite. Either way, your plan is built around foods you actually enjoy.'] },
    ],
    faqs: [{ q: 'Which app do you use?', a: 'Clients are set up in MyFitnessPal and receive the Macros Made Simple and SJF Client Nutrition Guides.' }],
  },
  {
    slug: 'strength-training-in-perimenopause-and-menopause', title: 'Why What Used to Work Suddenly Does Not: Training in Perimenopause and Menopause',
    excerpt: 'If your old routine stopped working, you are not broken. Here is how coaching shifts: strength, protein, recovery and simplicity.',
    category: 'Training', date: '2026-11-04', readMin: 6, image: P.demelo, pos: 'center 30%', author: A, related: ['will-lifting-make-women-bulky', 'motivation-vs-systems'],
    body: [
      { p: ['Many of the women I coach are in perimenopause or menopause and tell me the same thing: “What used to work suddenly does not.” This post is general education, not medical advice. Speak with your doctor about symptoms and treatment.'] },
      { h: 'What tends to help', ul: ['Heavy-enough strength training two to four days per week.', 'Protein at every meal.', 'Recovery: sleep, stress management and not training every day at maximum effort.', 'Simple habits and accountability instead of a quick fix.'] },
      { h: 'Training that respects your joints', p: ['Sam draws on Dr. Stuart McGill’s spine principles for hip, shoulder and low-back-friendly programming, and sessions are adjusted to how you feel each day.'] },
      { h: 'Support that fits real life', p: ['Busy professionals and moms need simplicity. A plan with clear lessons, weekly check-ins and a coach who answers keeps things doable.'] },
    ],
    faqs: [{ q: 'Is this safe for me?', a: 'Talk to your doctor before starting a new training or nutrition program, especially if you have medical conditions. Your coach will adjust training around injuries and limitations.' }],
  },
  {
    slug: 'what-is-fascial-stretch-therapy', title: 'What Is Fascial Stretch Therapy, and What Does a Session Feel Like?',
    excerpt: 'Assisted stretching on a massage table, with gentle traction and breath. Here is who it helps and what to expect.',
    category: 'Mobility', date: '2026-10-30', readMin: 5, image: P.portrait, pos: 'center 30%', author: A, related: ['will-lifting-make-women-bulky', 'strength-training-in-perimenopause-and-menopause'],
    body: [
      { p: ['Fascial Stretch Therapy (FST) is assisted stretching. You lie on a massage table, fully clothed, while your practitioner moves you through the stretches.'] },
      { h: 'What happens in a session', ul: ['Gentle traction opens up the joint.', 'Slow, wave-like movements are timed with your breathing.', 'Contract-relax stretches work the whole chain of tissue around a joint, not just one muscle.', 'It should never cause pain.'] },
      { h: 'Who it is for', ul: ['Tight hips, low back, neck or shoulders.', 'People who sit at a desk all day.', 'Lifters and active people who want better mobility and recovery.', 'Anyone with limited range of motion or general stiffness.'] },
      { h: 'Who should check with a doctor first', p: ['Acute injuries, recent surgery or fractures, blood clots, severe osteoporosis, unstable or very loose joints, infection or fever, and uncontrolled high blood pressure. Pregnancy or other medical conditions need a doctor’s OK first.'] },
    ],
    faqs: [{ q: 'How often should I book?', a: 'Once or twice a month for noticeable, lasting results, alongside regular body maintenance like solo stretching.' }],
  },
]
