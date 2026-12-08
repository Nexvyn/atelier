import type { Post } from './types'

export const post: Post = {
  slug: 'dont-wait-for-the-slide',
  title: "Don't wait for the slide to finish before fading in the content",
  date: '2026-08-24',
  cover: '/blog/dont-wait-for-the-slide.webp',
  description:
    'Start the content fade at ~60% of the page transition. Same pixels, same data, almost the same duration, but it reads as one motion instead of two.',
  tags: ['motion', 'perceived performance'],
  content: [
    {
      type: 'blockquote',
      content:
        "Design engineering tip: don't wait for a page transition to finish before animating the content in. Starting inside the slide reads as one continuous motion instead of two disconnected ones, and it hands the user the page a few hundred ms sooner.",
    },
    {
      type: 'paragraph',
      content:
        "There's a particular kind of UI transition that feels mechanical even when nothing is technically wrong with it. The page slides in. It stops. A beat. Then the content fades up. Two motions, end to end. Perfectly correct, perfectly dead.",
    },
    {
      type: 'paragraph',
      content:
        'The fix is small and weirdly specific: start the content fade about 60% of the way through the slide. Not after. During. The whole interaction changes character: what read as "panel arrived, content loaded" suddenly reads as "the page is opening, and the content is what\'s opening." Same pixels, same data, almost the same duration. It just feels like one thing instead of two.',
    },
    {
      type: 'paragraph',
      content:
        'I want to explain why this works, because the reason is perceptual. And I want to show you the timing, the math, three implementations, and where it breaks. But first, the idea in one line.',
    },
    { type: 'heading', content: 'The idea' },
    {
      type: 'paragraph',
      content:
        'Picture two identical browser windows. Same content: a hero, a title, three lines of text, a button. Same slide duration, same content duration. The only difference is when the content starts: after the slide finishes in the first, at 60% of the slide in the second. The first one feels slightly… bureaucratic.',
    },
    { type: 'demo', content: 'cards' },
    {
      type: 'paragraph',
      content:
        'The total time saved here is around 460ms. Not earth-shattering on its own, but multiplied across every page navigation in a session, it\'s the difference between an app that feels alive and one that feels like it\'s loading. And honestly, the time saving is almost secondary. The bigger win is that the overlapping version never has a "moment" between the slide and the content. No pause where your eye lands on an empty panel. The content arrives as the panel arrives.',
    },
    { type: 'heading', content: 'Why it works' },
    {
      type: 'paragraph',
      content:
        'Three things are going on. One is about perception, one is about time, one is about physics. They reinforce each other. Overlap any single one and you get a marginal improvement; overlap all three and the interaction qualitatively changes.',
    },
    {
      type: 'heading',
      content: 'Common fate',
    },
    {
      type: 'paragraph',
      content:
        'Gestalt psychology has a principle called common fate: the brain groups elements that move together in the same direction or timeline. If a page finishes sliding in, pauses, and then the content fades in, the brain registers this as two separate events. By starting the content animation at 60% of the page transition, the two motions overlap, and the brain perceives one continuous, fluid action.',
    },
    {
      type: 'paragraph',
      content:
        "The useful part is the felt consequence. When overlap is right, the content seems to unfold from the motion of the page itself, like a curtain revealing what's behind it as it draws. When overlap is missing, the content seems to arrive after the page, like a delivery truck pulling up after the door is already open. Same pixels, different verb.",
    },
    {
      type: 'heading',
      content: 'Reducing dead air',
    },
    {
      type: 'paragraph',
      content:
        'If you wait for a 500ms page transition to finish entirely before starting a 400ms content animation, the total time is 900ms. If you start the content animation at 60% (300ms into the page transition), you save about 300ms. Even though the data might still be loading, giving the user the visual content a few hundred milliseconds sooner makes the application feel significantly snappier and more responsive.',
    },
    {
      type: 'paragraph',
      content:
        "The interesting wrinkle here: the backend hasn't gotten faster. The data didn't load quicker. You just changed when the user sees the loaded thing. Perceived latency is the only latency the user ever experiences; actual latency is invisible to them. So a few hundred ms of perceived savings, repeated across hundreds of navigations per session, is the same as a few hundred ms of real backend savings, except you didn't have to touch the backend.",
    },
    {
      type: 'heading',
      content: 'Eliminating robot pauses',
    },
    {
      type: 'paragraph',
      content:
        "Sequential animations (A finishes, then B starts) feel mechanical and robotic. Real-world physics rarely works this way; momentum carries over. A thrown ball doesn't stop, hover, and then start spinning; it does both at once. Overlapping animations mimic natural physical movement, making the UI feel alive and organic.",
    },
    {
      type: 'paragraph',
      content:
        'I think this is the principle people are sensing when they call an interface "juicy" or "buttery." They\'re not asking for more animation, they\'re asking for animation that obeys physical intuition. Things in real life don\'t queue politely. They overlap, bleed into each other, carry momentum forward. When UI does the same, it stops feeling like a slideshow of states and starts feeling like a thing in motion.',
    },
    {
      type: 'blockquote',
      content:
        'The short version: overlap your content animation with your page transition by starting it at ~60% of the slide duration. Common fate: the brain reads it as one motion. Dead air: you save hundreds of ms of perceived load. Robot pauses: sequential feels mechanical, overlapping feels alive.',
    },
    { type: 'heading', content: 'The timing' },
    {
      type: 'paragraph',
      content:
        'The same timings, drawn out as bars on a shared 0–1800ms axis so the gap and the overlap are easy to compare.',
    },
    { type: 'demo', content: 'timeline' },
    {
      type: 'paragraph',
      content:
        'The 60% mark on the slide is the key point. Sequential waits until the slide is fully complete (1000ms) before starting content. Overlapping kicks content off at 600ms. The slide is still settling when the hero starts to fade in, and the last text line lands just after the slide stops. There is no moment where the panel is sitting empty.',
    },
    { type: 'heading', content: 'How to actually build it' },
    {
      type: 'paragraph',
      content:
        'The mechanism is always the same: `animation-delay`. The trick is to express that delay as a function of the slide duration, not as a magic constant, so when you tune the slide later the overlap tracks automatically.',
    },
    {
      type: 'heading',
      content: 'Pure CSS',
    },
    {
      type: 'paragraph',
      content:
        'The simplest possible version. No framework, no JS for the animation itself. The slide is 1000ms; the content fade is 500ms, starting at 600ms (which is 60% of 1000).',
    },
    {
      type: 'code',
      content: `/* Slide: 1000ms */
.panel {
  animation: slideIn 1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

/* Content: 500ms, starting at 60% of 1s = 0.6s */
.content {
  opacity: 0;
  animation: fadeIn 0.5s 0.6s ease-out forwards;
}

/* Stagger children so the content itself feels like motion */
.content > *:nth-child(1) { animation-delay: 0.6s; }
.content > *:nth-child(2) { animation-delay: 0.66s; }
.content > *:nth-child(3) { animation-delay: 0.72s; }
.content > *:nth-child(4) { animation-delay: 0.78s; }

@keyframes slideIn { to { transform: translateX(0); } }
@keyframes fadeIn  { to { opacity: 1; } }`,
    },
    {
      type: 'paragraph',
      content:
        'And this matters more than people remember: the reduced-motion fallback. Always honor it. Disabling the slide and doing a short fade is fine. Doing nothing at all is also fine. Doing the full overlapping slide anyway is not fine.',
    },
    {
      type: 'code',
      content: `@media (prefers-reduced-motion: reduce) {
  .panel   { animation: none; transform: none; }
  .content { animation: fadeIn 0.2s forwards; }
  .content > * { animation-delay: 0s !important; }
}`,
    },
    {
      type: 'heading',
      content: 'Framer Motion (React)',
    },
    {
      type: 'paragraph',
      content:
        "In React you don't usually want to hardcode delay values; derive them. `delay = slideDuration × 0.6` means when you tune the slide later, the overlap tracks automatically.",
    },
    {
      type: 'code',
      content: `import { motion } from "framer-motion";

const SLIDE_MS = 1000;
const FADE_MS  = 500;
const OVERLAP = 0.6;

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ x: "-100%" }}
      animate={{
        x: "0%",
        transition: {
          duration: SLIDE_MS / 1000,
          ease: [0.22, 1, 0.36, 1],
        },
      }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: {
            duration: FADE_MS / 1000,
            // the whole point: delay derived from slide duration
            delay: (SLIDE_MS / 1000) * OVERLAP,
            ease: "easeOut",
          },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}`,
    },
    {
      type: 'heading',
      content: 'Vue + built-in Transition',
    },
    {
      type: 'paragraph',
      content:
        "Same pattern in Vue, using the framework's `<Transition>` component with explicit CSS classes. The math is the same; only the wiring differs.",
    },
    {
      type: 'code',
      content: `<script setup>
const SLIDE_MS = 1000;
const FADE_MS  = 500;
const CONTENT_DELAY = SLIDE_MS * 0.6; // 600ms
</script>

<template>
  <Transition name="page" :css="true">
    <div class="page">
      <div class="content">…</div>
    </div>
  </Transition>
</template>

<style scoped>
.page-enter-active {
  animation: slideIn 1s cubic-bezier(0.22, 1, 0.36, 1);
}

/* The overlap: content fade starts at 60% of the slide */
.page-enter-active .content {
  opacity: 0;
  animation: fadeIn 0.5s 0.6s ease-out forwards;
}
</style>`,
    },
    { type: 'heading', content: 'Where it breaks' },
    {
      type: 'paragraph',
      content:
        'Overlap is not free, and "always overlap by 60%" is a worse rule than "usually overlap by 60%." Some situations fight back.',
    },
    {
      type: 'list',
      content: [
        'Text-heavy content + long horizontal slide: if users are trying to read while the page is still translating sideways, the parallax causes eye strain. Cap horizontal slides at ~250ms for text pages, or skip the overlap entirely on long-form content.',
        'Reduced motion is requested: always honor `prefers-reduced-motion`. Skip the slide, do a quick fade. Overlap with reduced motion defeats the entire point of the preference.',
        'Content depends on layout measurement: if position is computed from measured container dimensions (a chart that needs width, a masonry grid that needs heights), overlapping can cause it to measure mid-transition and snap. Wait for layout, then overlap.',
        "Slides faster than ~400ms: there's no useful window to overlap; the slide is over before the content fade gets going. Let the slide finish and do a fast fade, or skip the slide entirely.",
        "Accessibility focus paths: overlapping animations can land focus on an element before it's visible. Use `aria-hidden` during the transition and move focus in a `requestAnimationFrame` after the content fade starts, not before.",
      ].join('\n'),
    },
    {
      type: 'blockquote',
      content:
        'Accessibility note: overlapping animation is a visual enhancement. It must never block content from being announced, focused, or interacted with. Build the structure first, layer the motion on top, not the other way around. A user navigating by keyboard should never even notice the overlap is happening.',
    },
    { type: 'heading', content: 'Beyond page transitions' },
    {
      type: 'paragraph',
      content:
        "The 60% rule isn't specific to route changes. It generalizes to any compound animation where one motion is structural and the other is content, anything where you'd otherwise be tempted to write `await slide.finished; content.fadeIn()`.",
    },
    {
      type: 'list',
      content: [
        "Modals: the backdrop dim and the modal scale-up should share a temporal window. Don't wait for the dim to finish before the modal starts rising.",
        'Dropdown menus: the menu container opens, and the items stagger in starting at ~60% of the open. Otherwise you get the "container arrived, now where are the items?" pause.',
        'Skeleton → real content swap: begin fading in the real content before the skeleton has fully faded out. The crossfade hides the swap; the user never sees a frame with neither skeleton nor content.',
        "Tabs: the underline slides and the panel content swap should overlap, not chain. The underline's motion is the visual anchor; the content swap resolves as the underline arrives, not after.",
        'Toasts: the slide-in and the icon bounce should overlap by ~60%. The bounce is the content; the slide is the structure.',
        "Drawers / side sheets: the drawer slide and the content fade-in should overlap. Waiting for the drawer to fully open before showing what's inside is the canonical robot pause.",
        'Cards on hover: the card lift and the action reveal should overlap, not sequence.',
      ].join('\n'),
    },
    {
      type: 'paragraph',
      content:
        'General rule: any two motions that the user should perceive as "one thing happening" should overlap by at least 40–60%. Anything less and the brain starts counting them as two.',
    },
    { type: 'heading', content: 'Takeaways' },
    {
      type: 'list',
      content: [
        "Overlap, don't sequence: start the content fade at ~60% of the slide duration. The slide keeps the structural motion; the content rides on top of it.",
        'Why it works: common fate (Gestalt, the brain reads it as one motion), dead air (perceived latency drops by hundreds of ms), robot pauses (sequential feels mechanical; overlapping mimics real-world momentum).',
        'Make the delay adaptive: `delay = slideDuration × 0.6`, so when you tune the slide later the overlap tracks automatically.',
        'Respect the exceptions: reduced motion, text-heavy slides, layout-dependent content, accessibility focus. All reasons to skip the overlap or do something simpler.',
        'Generalize: modals, dropdowns, tabs, toasts, drawers, hover cards, any compound motion where one part is structural and the other is content.',
      ].join('\n'),
    },
    {
      type: 'paragraph',
      content:
        'The deeper lesson, if there is one: animation is choreography. Two motions that share a temporal window read as one gesture; two motions that don\'t read as bureaucracy. Most "slow" UIs are just badly sequenced. Fix the sequencing, and the same total duration feels instant.',
    },
  ],
}
