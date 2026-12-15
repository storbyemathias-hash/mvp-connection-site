/**
 * ONE PLACE FOR EVERYTHING YOU MUST FILL IN.
 * Search the project for "TODO(fill-in)" to find every remaining slot.
 */

export const SITE = {
  name: 'MVP Connection',
  shortName: 'MVP',
  url: 'https://mvpconnection.co',
  phoneDisplay: '(804) 729-9150',
  phoneHref: '+18047299150',
  email: 'contact@mvpconnection.co',
  legalName: 'Storbye MVP Connection',
  legalForm: 'sole proprietorship, Norway',
  orgNo: '938 893 586',
  address: 'Gartnerisvingen 51, 1481 Hagan, Norway',
  description:
    'We build your website and set up automatic customer texts: a text back when you miss a call, Google review requests and reminders for past customers. For plumbing and HVAC shops. Free 14-day trial.',
};

export const PILOT = {
  headline: 'Free 14-day trial',
  // TODO(fill-in): confirm the exact trial terms you want to promise.
  detail: 'Try it free for 14 days. We do the setup.',
};

/** Analytics: Plausible. Leave empty to disable (e.g. while building). */
// TODO(fill-in): your Plausible site domain, e.g. "mvpconnection.com"
export const PLAUSIBLE_DOMAIN = '';

/* The GHL chat widget script lives in src/layouts/Base.astro.
   The callback form webhook is parked: see src/parked/README.md. */
export const GHL = {
  // Demo call calendar. In GHL: Calendars > the demo calendar > Share > copy the
  // booking link (looks like https://api.leadconnectorhq.com/widget/booking/XXXX). Shown on /book.
  calendarUrl: 'https://api.leadconnectorhq.com/widget/booking/XBSMQxZeXYCFWjTMgpwK',
};

/** /review: star rating page we text to customers after a job. */
export const REVIEW = {
  // 5 stars go here. In Google Business Profile: "Ask for reviews" > copy the link
  // (looks like https://g.page/r/XXXX/review).
  // TODO(fill-in): your Google review link.
  googleReviewUrl: '',
  // 1-4 stars: the feedback form posts JSON here. In GHL: Automation > Workflows >
  // trigger "Inbound Webhook" > copy the URL. Empty = the form opens an email to SITE.email instead.
  // TODO(fill-in): GHL webhook URL for feedback.
  feedbackWebhookUrl: '',
};

export type Plan = {
  name: string;
  price: number;
  pitch: string;
  features: string[];
};

/** The one offer. Everything is in it. */
// TODO(fill-in): confirm the offer wording.
export const OFFER: Plan = {
  name: 'Everything included',
  price: 297,
  pitch: 'Your website plus automatic texts that win you more calls, more reviews and more repeat jobs.',
  features: [
    'A website for your shop, built and hosted by us',
    'Missed-call text-back',
    'Automatic Google review requests',
    'Reminders that bring past customers back',
    'Review kickstart for your past customers',
  ],
};

/** "How does this get you more business?" on /pricing. One row per thing in the offer. */
export const HOW_IT_PAYS: {
  name: string; title: string; what: string; win: string;
  mock: 'website' | 'textback' | 'reviews' | 'followup' | 'kickstart';
}[] = [
  {
    name: 'Website',
    title: 'People find you and call',
    what: 'A clean, fast site with a big call button and a chat. We build it, host it and keep it running.',
    win: 'More people who find you actually pick up the phone.',
    mock: 'website',
  },
  {
    name: 'Missed-call text-back',
    title: 'Missed calls stop walking away',
    what: 'Can\'t pick up? The caller gets a text from your shop in seconds, so they wait for you instead of calling the next guy.',
    win: 'Jobs you used to lose to voicemail come back to you.',
    mock: 'textback',
  },
  {
    name: 'Google review requests',
    title: 'Every job turns into a review',
    what: 'After each job, your customer gets a friendly text asking for a Google review, plus a few polite nudges. It stops when they leave one.',
    win: 'More reviews help you rank higher on Google, so more people see you and pick you.',
    mock: 'reviews',
  },
  {
    name: 'Past-customer reminders',
    title: 'Old customers book again',
    what: 'When it\'s time for a tune-up, a flush or a check-up, your past customers get a reminder text from you.',
    win: 'Repeat jobs without paying for ads.',
    mock: 'followup',
  },
  {
    name: 'Review kickstart',
    title: 'A pile of reviews, fast',
    what: 'Got a list of past customers? We text them once and ask for a review on the jobs you already did.',
    win: 'Your Google profile gets a boost in week one, not month six.',
    mock: 'kickstart',
  },
];

/**
 * Testimonials stay hidden until this list has real entries.
 * Never add made-up quotes. Format: { quote, name, company, city }
 */
export const TESTIMONIALS: { quote: string; name: string; company: string; city: string }[] = [];

// TODO(fill-in): review every answer so it matches how you actually work.
export const FAQ: { q: string; a: string }[] = [
  {
    q: 'So what am I actually paying for?',
    a: 'A website for your shop, plus automatic customer texts: a text back when you miss a call, a Google review request after each job, reminders that bring past customers back, and a one-time Review kickstart for your past customers. We set it all up and keep it running for one monthly price.',
  },
  {
    q: 'When will I see it working?',
    a: 'The missed-call text works from the day we switch it on. Reviews and repeat jobs build up over the following weeks as you finish jobs.',
  },
  {
    q: 'Do I need a new phone number?',
    a: 'No. You keep the number on your truck and your ads. We set up call forwarding so missed calls trigger the text. We walk you through it on the setup call.',
  },
  {
    q: 'Do I have to learn new software?',
    a: 'No. If you can send a text, you can use this. Customer messages and replies show up as texts on your phone. There is an app if you want it, but you don\'t have to touch it.',
  },
  {
    q: 'Is the website really included?',
    a: 'Yes. It comes with a fast, phone-friendly website for your shop, with a chat that collects job details for you. We build it, host it and keep it running.',
  },
  {
    q: 'What is Review kickstart?',
    a: 'If you have a list of past customers, we send them one text asking for a Google review on the job you already did. Only people who were your customers, and every text lets them reply STOP.',
  },
  {
    q: 'How does the free trial work?',
    a: 'You get 14 days at no cost. We set everything up first, so the 14 days are real use, not setup time. Keep it or cancel before the trial ends.',
  },
  {
    q: 'Is there a contract?',
    a: 'No. You pay month to month and can cancel anytime. If it works for you, you\'ll stay. If it doesn\'t, you shouldn\'t have to.',
  },
  {
    q: 'Is texting customers legal?',
    a: 'Yes, when it is done right. We register your texting with the US carriers (A2P 10DLC), only text people who contacted you or agreed to it, and every message lets them reply STOP.',
  },
];
