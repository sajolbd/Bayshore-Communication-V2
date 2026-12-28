export type BlogPost = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  readTime: string;
  published: string;
  takeaways: readonly string[];
  sections: readonly {
    heading: string;
    body: string;
  }[];
};

export const posts: readonly BlogPost[] = [
  {
    slug: "seo-and-ai-search-service-pages",
    category: "Search Engine Optimization",
    title:
      "How to Structure Service Pages for Both Google SEO and AI Search",
    excerpt:
      "Clear headings, direct answers and real project evidence help both traditional search crawlers and AI answer engines recommend your business.",
    image: "/blog/seo-and-ai-search-service-pages.webp",
    imageAlt:
      "Abstract glowing search nodes and structured hierarchy cards for SEO and AI search",
    readTime: "5 min read",
    published: "December 2026",
    takeaways: [
      "Lead every service page with who it is for, what gets delivered and how to start.",
      "Answer real client questions in concise paragraphs so AI summaries can cite them accurately.",
      "Keep clean URLs, descriptive titles and internal links connecting services to relevant case studies.",
    ],
    sections: [
      {
        heading: "Start with the exact language clients search",
        body: "Most businesses describe their services using internal jargon instead of the phrases prospective customers type into Google or an AI assistant. Reviewing real search queries and client emails usually reveals specific task-based or industry-based terms that deserve their own clear headings.",
      },
      {
        heading: "Give direct answers before going deep",
        body: "AI Overviews and answer engines favor pages that explain a concept cleanly in the first two or three sentences under a clear heading. Instead of burying practical facts—like what a process involves or who qualifies—place concise summaries right at the top of each section.",
      },
      {
        heading: "Connect claims to verifiable proof",
        body: "Generic marketing slogans rarely earn citations or trust. Link service pages directly to step-by-step case studies, clear handover practices and specific tools your team actually uses so both readers and search systems see concrete substance.",
      },
    ],
  },
  {
    slug: "homepage-conversion-for-clinics-and-law-firms",
    category: "Website Design",
    title:
      "What Makes a Clinic or Law Firm Homepage Convert First-Time Visitors",
    excerpt:
      "First-time visitors arrive either ready to call or still comparing options. A clear opening screen serves both journeys without clutter.",
    image: "/blog/homepage-conversion-for-clinics-and-law-firms.webp",
    imageAlt:
      "Laptop and smartphone displaying clean conversion-focused website wireframes",
    readTime: "6 min read",
    published: "December 2026",
    takeaways: [
      "Pair one primary action (appointment or case review) with a visible phone link on the first screen.",
      "Introduce real clinicians or attorneys early so visitors know who they will speak with.",
      "Separate distinct practice areas or treatments clearly in the main navigation.",
    ],
    sections: [
      {
        heading: "Serve both ready-to-book and researching visitors",
        body: "Someone who has already received a referral wants the phone number or booking button immediately. Another visitor arriving from organic search needs to verify your specialty, meet the team and understand what happens on a first visit before taking action.",
      },
      {
        heading: "Remove friction at the moment of enquiry",
        body: "Forcing visitors to navigate through multiple pages just to ask a simple question increases mobile drop-off. Keeping a short, plain-language contact option alongside direct phone access makes reaching out effortless on any device.",
      },
      {
        heading: "Answer practical questions up front",
        body: "In healthcare and legal services, practical details—like payment plans, consultation steps and what to expect next—often decide whether a visitor calls you or clicks back to search results.",
      },
    ],
  },
  {
    slug: "wordpress-vs-custom-nextjs",
    category: "Software Development",
    title:
      "WordPress vs. Custom Next.js: Choosing the Right Stack for Your Team",
    excerpt:
      "The best platform depends on how often your team edits pages, what integrations you need and how fast your site must perform on mobile.",
    image: "/blog/wordpress-vs-custom-nextjs.webp",
    imageAlt:
      "Modular content blocks compared alongside layered custom engineering architecture",
    readTime: "5 min read",
    published: "November 2026",
    takeaways: [
      "Choose WordPress when non-technical editors publish frequent blog posts and landing pages.",
      "Choose custom Next.js when performance, custom workflows, portals or tight API integrations matter most.",
      "Whichever stack you choose, insist on clean handover and full ownership of your code and accounts.",
    ],
    sections: [
      {
        heading: "When WordPress is the smarter choice",
        body: "If your marketing team regularly publishes articles, updates service blocks and runs campaign landing pages without waiting on a developer, a well-built WordPress theme with reusable blocks gives them fast day-to-day control.",
      },
      {
        heading: "When a custom Next.js build pays off",
        body: "When you need sub-second static speed, custom calculators, client dashboards, CRM automation or complex multi-step workflows, a custom React and Next.js architecture removes plugin bloat and gives full engineering control.",
      },
      {
        heading: "Plan for long-term maintenance before building",
        body: "Every site needs updates, backups and uptime monitoring. Before choosing a stack, decide who will handle routine edits, security patches and performance checks after launch day.",
      },
    ],
  },
  {
    slug: "pre-launch-website-checklist",
    category: "Engineering",
    title: "A Practical Pre-Launch Checklist for Faster, Safer Website Releases",
    excerpt:
      "Before pointing your domain to a new website, verify redirects, mobile speed, forms, tracking and account access to prevent launch-day surprises.",
    image: "/blog/pre-launch-website-checklist.webp",
    imageAlt:
      "Security shield, speed gauge arc and verified launch checkmark in 3D editorial style",
    readTime: "4 min read",
    published: "November 2026",
    takeaways: [
      "Map 301 redirects for every legacy URL that earns search traffic or backlinks.",
      "Test every enquiry form, phone link and confirmation flow on real phones before launch.",
      "Verify SSL, backups, robots.txt, sitemap and analytics tags on the production domain.",
    ],
    sections: [
      {
        heading: "Protect existing search rankings with redirects",
        body: "Redesigns often lose hard-earned organic traffic simply because old URLs return 404 errors. Export your top-performing URLs from Google Search Console and verify every single redirect before switching DNS.",
      },
      {
        heading: "Test critical user paths on real mobile devices",
        body: "Check tap targets, navigation drawers, form inputs and image loading on actual phones—not just resized desktop windows. Layout shifts and slow hero images are easiest to fix before launch.",
      },
      {
        heading: "Document accounts and handover details",
        body: "Keep a clear record of where your domain, hosting, SSL certificates, backups and analytics live so your internal team always has full administrative access.",
      },
    ],
  },
  {
    slug: "industry-specific-landing-pages",
    category: "Digital Marketing",
    title: "Why Industry-Specific Landing Pages Outperform Generic Service Lists",
    excerpt:
      "A contractor searching for construction bookkeeping and a clinic looking for patient SEO want proof you understand their exact industry.",
    image: "/blog/industry-specific-landing-pages.webp",
    imageAlt:
      "Three tailored browser landing page cards fanned neatly in perspective",
    readTime: "5 min read",
    published: "October 2026",
    takeaways: [
      "Match dedicated landing pages to the exact industries and tasks your best clients search for.",
      "Use real industry terminology, common bottlenecks and relevant case studies on each page.",
      "Compare enquiry quality by landing page to guide future ad spend and SEO priorities.",
    ],
    sections: [
      {
        heading: "Specificity signals immediate relevance",
        body: "When a visitor sees their own industry named clearly in your menu and headline, they immediately know they are in the right place. Generic lists force buyers to guess whether you have handled businesses like theirs.",
      },
      {
        heading: "Better alignment for both SEO and paid campaigns",
        body: "Sending Google Ads or organic clicks to a tailored industry page improves relevance, lowers bounce rates and makes conversion tracking far clearer than routing every visitor to a single broad homepage.",
      },
      {
        heading: "Build depth gradually around proven demand",
        body: "You do not need fifty pages on day one. Start with the three or four industries that bring your strongest client fit, measure enquiries, and expand based on real search data.",
      },
    ],
  },
  {
    slug: "privacy-safe-enquiry-tracking",
    category: "Analytics",
    title: "Measuring Qualified Enquiries Without Breaking Visitor Privacy",
    excerpt:
      "Track which pages, search terms and channels drive real calls and form submissions—while keeping sensitive client details out of analytics.",
    image: "/blog/privacy-safe-enquiry-tracking.webp",
    imageAlt:
      "Rising frosted-glass analytics bars protected behind a privacy shield",
    readTime: "4 min read",
    published: "October 2026",
    takeaways: [
      "Measure form starts, completed submissions and phone clicks by landing page and device.",
      "Never pass personal health, legal or form message contents into third-party analytics tools.",
      "Review aggregate conversion trends monthly to decide which pages to improve next.",
    ],
    sections: [
      {
        heading: "Track outcomes, not vanity pageviews",
        body: "Traffic numbers only tell half the story. Grouping completed appointment requests, proposal briefs and phone clicks by the entry page shows which search terms and campaigns actually generate business.",
      },
      {
        heading: "Keep sensitive details strictly private",
        body: "Especially for healthcare clinics and law firms, analytics should record only aggregate events—such as which page triggered a submission—and never capture personal details or message contents.",
      },
      {
        heading: "Turn reports into clear next steps",
        body: "A useful monthly report highlights two or three concrete improvements—such as tightening a slow mobile landing page or expanding a high-converting service section—rather than burying teams in charts.",
      },
    ],
  },
];
