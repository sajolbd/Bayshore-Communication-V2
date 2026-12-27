import type { projects } from "@/components/Work/projects";

export type ProjectDomain = (typeof projects)[number]["domain"];

export type CaseStudyStep = {
  id: string;
  phase: string;
  title: string;
  body: string;
  points: readonly string[];
};

export type CaseStudy = {
  headline: string;
  summary: string;
  audience: string;
  primaryGoal: string;
  focusAreas: readonly string[];
  steps: readonly CaseStudyStep[];
  measure: {
    title: string;
    body: string;
    checkpoints: readonly string[];
  };
};

export const studies: Record<ProjectDomain, CaseStudy> = {
  medicalweightlosstampa: {
    headline: "Making the first appointment easy to find",
    summary:
      "A clear landing flow for a Tampa weight management clinic that serves both ready-to-book visitors and cautious first-time patients.",
    audience: "New and returning weight management patients in Tampa",
    primaryGoal: "Start an appointment request or call the clinic directly",
    focusAreas: [
      "Opening hierarchy",
      "New-patient booking flow",
      "Service navigation",
    ],
    steps: [
      {
        id: "challenge",
        phase: "The challenge",
        title: "Serving two kinds of patients on the same landing screen",
        body: "Someone arriving from a search for a Tampa weight management clinic may already be ready to book. Another visitor is still trying to understand who runs the program and what happens during a first visit. Presenting a long list of wellness services up front makes both tasks slower and harder to scan.",
        points: [
          "Ready-to-book visitors need an immediate, unmistakable appointment path.",
          "First-time visitors want reassurance about the team and program before committing.",
          "Secondary offerings like skincare can dilute the main message if given equal weight.",
        ],
      },
      {
        id: "approach",
        phase: "Strategy & structure",
        title: "Leading with the core program and direct contact",
        body: "We structured the opening screen around the clinic’s primary weight management program and spoke directly to new patients in the booking prompt. Keeping the clinic phone number visible in the header gives hesitant visitors a low-friction way to ask a question before scheduling.",
        points: [
          "Focused the opening message squarely on weight management for new patients.",
          "Placed a direct appointment prompt alongside the primary introduction.",
          "Kept the phone number anchored in the header for quick pre-visit questions.",
        ],
      },
      {
        id: "experience",
        phase: "Visitor walkthrough",
        title: "Guiding readers from program overview to team trust",
        body: "Directly beneath the introduction, numbered sections walk through the clinic’s purpose and introduce the people behind the care. Additional services such as skincare remain accessible in the navigation without competing with the opening message.",
        points: [
          "Step-by-step sections explain the clinic’s approach in plain, scannable order.",
          "Dedicated team introductions help visitors see who they will meet.",
          "Top-level navigation keeps secondary wellness services organized and easy to reach.",
        ],
      },
      {
        id: "outcome",
        phase: "The outcome",
        title: "One cohesive path for both decisive and researching visitors",
        body: "A new patient can initiate an appointment straight from the first screen without hunting through subpages. Someone comparing Tampa clinics can review the clinic’s philosophy and staff first, then return to the exact same booking option with confidence.",
        points: [
          "Shorter route from search arrival to first appointment request.",
          "Clearer distinction between the flagship program and supporting services.",
          "Consistent booking option available whether a visitor decides early or reads further.",
        ],
      },
    ],
    measure: {
      title: "Track how visitors reach the booking step",
      body: "Review whether visitors convert immediately from the hero prompt or look for team details before scheduling.",
      checkpoints: [
        "Compare completed bookings started from the opening screen against bookings made after visiting the team section.",
        "Monitor header phone clicks separately on mobile and desktop to gauge pre-visit questions.",
        "Review scroll depth through the numbered program overview to spot where readers pause.",
      ],
    },
  },

  "trip-law": {
    headline: "Connecting an immigration search to a named attorney",
    summary:
      "Search-aligned structure and a personal opening screen that introduces Florida immigration attorney Hardam Tripathi to international and local families.",
    audience: "Families and individuals researching U.S. immigration representation",
    primaryGoal: "Connect search visitors directly to a consultation or phone call",
    focusAreas: [
      "Search & metadata alignment",
      "Attorney-led trust",
      "Consultation pathways",
    ],
    steps: [
      {
        id: "challenge",
        phase: "The challenge",
        title: "Building familiarity with visitors searching from abroad",
        body: "A family researching U.S. immigration services from another country usually arrives with a specific legal question, yet little prior familiarity with a Florida law practice. The website has to help them confirm the firm handles their matter and immediately show who is available to speak with them.",
        points: [
          "Prospective clients often search by specific visa or immigration issue, not firm name.",
          "Remote visitors need clear human presence before trusting a firm with sensitive cases.",
          "Complex immigration offerings can overwhelm visitors if not clearly grouped.",
        ],
      },
      {
        id: "approach",
        phase: "Strategy & structure",
        title: "Pairing search discovery with a human introduction",
        body: "Building on research into real client search terms and updated page metadata, the opening screen puts a real person front and center. Attorney Hardam Tripathi is introduced by name alongside his photograph and a direct consultation option.",
        points: [
          "Aligned page titles, metadata and service structure with how clients search.",
          "Featured Hardam Tripathi by name and photo on the opening screen.",
          "Paired the personal introduction with a prominent consultation action.",
        ],
      },
      {
        id: "experience",
        phase: "Visitor walkthrough",
        title: "Supporting both deep research and quick outreach",
        body: "Visitors can browse specific immigration services, read the attorney’s background or follow the firm’s news and podcast to get comfortable with the practice. Anyone who already knows they want to speak with the firm can take the direct appointment link without extra detours.",
        points: [
          "Dedicated service sections let visitors confirm relevance to their case quickly.",
          "Attorney biography, firm news and podcast provide deeper credibility for researchers.",
          "Direct appointment and phone links give decisive visitors an immediate shortcut.",
        ],
      },
      {
        id: "outcome",
        phase: "The outcome",
        title: "A clear bridge from search query to legal conversation",
        body: "Prospective clients can immediately identify the attorney, verify the practice’s areas of work and choose between calling the office or requesting an appointment online—even when reaching out from another country.",
        points: [
          "Stronger personal connection right on the first screen.",
          "Cleaner path from organic search landing pages to consultation requests.",
          "Two clear contact choices tailored to different time zones and preferences.",
        ],
      },
    ],
    measure: {
      title: "Measure consultations by entry page and channel",
      body: "Connect organic landing pages with real enquiries to see which immigration topics bring the most qualified conversations.",
      checkpoints: [
        "Track consultation requests by the specific service page where a search visitor first arrived.",
        "Review phone clicks separately from online appointment requests, especially across time zones.",
        "Monitor engagement with attorney bio and podcast content before consultation submissions.",
      ],
    },
  },

  tsgproadvisor: {
    headline: "Helping tax professionals choose their next step",
    summary:
      "A segmented resource hub that separates education, tax software and mentorship so tax professionals can self-select the right starting point.",
    audience: "New tax preparers and established tax practices evaluating growth tools",
    primaryGoal: "Guide professionals to the right program before joining the network",
    focusAreas: [
      "Audience segmentation",
      "Offer clarity",
      "Event & mentorship routing",
    ],
    steps: [
      {
        id: "challenge",
        phase: "The challenge",
        title: "One homepage serving beginners and established practices",
        body: "A first-time tax preparer looking for training and an established practice comparing professional software can land on the exact same page. A single generic invitation to join gives neither visitor enough detail to tell whether the network fits their current stage.",
        points: [
          "New preparers and experienced firm owners arrive with completely different priorities.",
          "A single catch-all membership pitch leaves visitors guessing what is included.",
          "Returning learners need a fast route to upcoming events without re-reading basics.",
        ],
      },
      {
        id: "approach",
        phase: "Strategy & structure",
        title: "Breaking the offer into three distinct starting points",
        body: "TSG ProAdvisor separates education, tax software and mentorship into clearly labeled pathways. The opening section establishes who the platform serves, and concise service descriptions explain what each track provides before asking for a commitment.",
        points: [
          "Spoke clearly to tax professionals right in the opening section.",
          "Split education, tax software and mentorship into distinct entry cards and routes.",
          "Explained the practical scope of each track before presenting a join prompt.",
        ],
      },
      {
        id: "experience",
        phase: "Visitor walkthrough",
        title: "Tailored routes based on the visitor’s immediate task",
        body: "Each visitor can move straight into the area that matches their goal: a preparer seeking operational guidance can explore mentorship, a returning member or learner can jump directly to events, and someone comparing tools can start with the software overview.",
        points: [
          "Mentorship pathway supports preparers looking for hands-on practice guidance.",
          "Events entry point lets returning learners browse upcoming sessions immediately.",
          "Software overview gives practice owners concrete product context up front.",
        ],
      },
      {
        id: "outcome",
        phase: "The outcome",
        title: "Better-informed enquiries from visitors who know what fits",
        body: "Prospective members can explore the exact resource that matches their immediate need before deciding to join the network, reducing confusion and making follow-up conversations more focused.",
        points: [
          "Self-guided discovery across education, software and mentorship.",
          "Clearer value proposition before asking visitors to enquire or register.",
          "Faster navigation for returning professionals looking specifically for events.",
        ],
      },
    ],
    measure: {
      title: "Compare track interest against membership enquiries",
      body: "Use page-level pathways to see which pillar attracts the strongest demand and leads to network membership.",
      checkpoints: [
        "Compare visits across education, software and mentorship pages with subsequent membership enquiries.",
        "Count event registrations separately from general network enquiries.",
        "Track repeat visits to the events section to measure returning learner engagement.",
      ],
    },
  },

  mcfloridalaw: {
    headline: "Giving two legal practice areas distinct entry points",
    summary:
      "Clear dual-practice navigation for a Tampa Bay law firm serving both personal injury and criminal defense clients without mixing urgent journeys.",
    audience: "Tampa Bay residents seeking personal injury or criminal defense counsel",
    primaryGoal: "Route visitors to the right practice area or immediate legal contact",
    focusAreas: [
      "Dual-practice navigation",
      "Urgent contact visibility",
      "Attorney credibility",
    ],
    steps: [
      {
        id: "challenge",
        phase: "The challenge",
        title: "Two urgent legal needs requiring very different information",
        body: "McCulloch Law represents people recovering from an injury alongside people facing criminal charges. Both groups may need to speak with an attorney urgently, yet each needs completely different reassurance and legal details before picking up the phone.",
        points: [
          "Personal injury and criminal defense clients look for different case information.",
          "Blending both practices under vague labels slows down stressed visitors.",
          "Visitors who already have a referral should not be forced through educational pages.",
        ],
      },
      {
        id: "approach",
        phase: "Strategy & structure",
        title: "Separating the practices while keeping contact above the menu",
        body: "The main navigation names personal injury and criminal defense individually so visitors recognize their situation at a glance. Above the navigation, a persistent phone number and appointment option stay within reach, supported by attorney background and client testimonials.",
        points: [
          "Named both practice areas clearly in the top-level menu.",
          "Placed phone contact and appointment scheduling above the primary navigation.",
          "Included attorney profile details and testimonials for visitors comparing firms.",
        ],
      },
      {
        id: "experience",
        phase: "Visitor walkthrough",
        title: "Supporting both topic-first and referral-first visitors",
        body: "Someone researching an injury claim can open the personal injury section directly and read relevant guidance. Meanwhile, a visitor who was referred to the attorney can use the top appointment prompt or phone number immediately without clicking through either practice section.",
        points: [
          "Direct entry into personal injury or criminal defense from the primary header.",
          "Fast-track phone and appointment access for visitors ready to speak right away.",
          "Credibility signals available on the homepage for people weighing local options.",
        ],
      },
      {
        id: "outcome",
        phase: "The outcome",
        title: "Two clean ways to begin—by practice area or direct contact",
        body: "The site removes guesswork for stressed visitors by pairing clear practice-area separation with always-visible contact options from the very first screen.",
        points: [
          "Zero ambiguity about whether the firm handles injury or defense cases.",
          "Immediate access to calls and appointments from any starting point.",
          "Balanced layout that supports both quick action and careful firm comparison.",
        ],
      },
    ],
    measure: {
      title: "Compare conversion behavior across both practice areas",
      body: "Separate homepage contact activity from practice-area conversions to see which group prefers reading before calling.",
      checkpoints: [
        "Compare appointment requests and phone clicks originating from personal injury vs. criminal defense pages.",
        "Measure direct homepage enquiries separately to understand referral and brand-search behavior.",
        "Review mobile tap-to-call share for time-sensitive legal enquiries.",
      ],
    },
  },

  carterinjurylaw: {
    headline: "Putting a case review within reach on the first screen",
    summary:
      "An above-the-fold case evaluation form paired with direct phone access so injured visitors can reach out immediately in whichever way feels easiest.",
    audience: "People seeking legal guidance after an injury",
    primaryGoal: "Make phone calls and written case review requests effortless from screen one",
    focusAreas: [
      "Above-the-fold enquiry form",
      "Plain-language intake",
      "Dual contact options",
    ],
    steps: [
      {
        id: "challenge",
        phase: "The challenge",
        title: "Reducing friction at the moment someone decides to reach out",
        body: "A visitor searching for an injury attorney might want to call immediately—or they might only have a quiet minute to send a short message. Forcing everyone to click through to a separate contact page adds unnecessary effort right at the point of enquiry.",
        points: [
          "Not every injured visitor is in a place where they can make a phone call.",
          "Extra navigation steps to reach a contact form increase drop-off on mobile.",
          "Visitors should not have to classify their legal claim before asking for help.",
        ],
      },
      {
        id: "approach",
        phase: "Strategy & structure",
        title: "Pairing attorney presence, phone access and a short form",
        body: "Carter Injury Law combines the attorney’s photograph with a visible phone number and a concise case evaluation form directly in the opening section. A clear heading sets expectations for what the form does before a visitor types a single character.",
        points: [
          "Placed attorney photo, phone link and case evaluation form together above the fold.",
          "Used a direct heading to explain the form’s purpose up front.",
          "Kept supporting practice areas and FAQs close by without crowding the hero.",
        ],
      },
      {
        id: "experience",
        phase: "Visitor walkthrough",
        title: "Letting visitors explain their situation in their own words",
        body: "The form asks only for essentials—name, phone number, email and a brief message—so visitors can describe what happened naturally instead of navigating legal jargon. People who want to learn more first can browse practice areas and frequently asked questions at their own pace.",
        points: [
          "Four straightforward fields keep completion fast on both phone and desktop.",
          "Open message box lets visitors describe their situation in plain language.",
          "Practice areas and FAQs stay easily reachable for visitors doing deeper research.",
        ],
      },
      {
        id: "outcome",
        phase: "The outcome",
        title: "Written and phone contact both ready without extra clicks",
        body: "A visitor can request a case review without first identifying a legal category or hunting for a contact page. Both calling and writing are equally clear from the opening view.",
        points: [
          "Eliminated the extra page hop required to start a written enquiry.",
          "Lowered cognitive load by removing mandatory legal category selectors.",
          "Balanced immediate conversion tools with informative background pages.",
        ],
      },
    ],
    measure: {
      title: "Evaluate form completion while protecting visitor privacy",
      body: "Focus analytics on usability and completion rates across devices without ever capturing sensitive enquiry text.",
      checkpoints: [
        "Compare form starts against successful submissions broken down by mobile vs. desktop.",
        "Measure phone link clicks alongside form submissions to understand channel preference.",
        "Ensure the contents of visitor messages remain strictly excluded from analytics tools.",
      ],
    },
  },

  jachimekchiro: {
    headline: "Answering practical questions before a chiropractic visit",
    summary:
      "A patient-friendly clinic website that brings team details, payment options, reviews and appointment booking into one reassuring journey.",
    audience: "Prospective new patients and returning chiropractic clients",
    primaryGoal: "Answer practical first-visit questions and guide patients into booking",
    focusAreas: [
      "New-patient clarity",
      "Payment & team transparency",
      "Trust & review access",
    ],
    steps: [
      {
        id: "challenge",
        phase: "The challenge",
        title: "Practical uncertainties that come before booking care",
        body: "Before scheduling a first chiropractic visit, most people want straightforward answers: who they will meet, how payment works and whether the clinic treats their concern. When those details are buried, hesitant visitors often leave without booking.",
        points: [
          "First-time patients look for clinician profiles and payment clarity before committing.",
          "Independent patient feedback strongly influences trust in local healthcare.",
          "Returning patients simply want the phone number without wading through intro copy.",
        ],
      },
      {
        id: "approach",
        phase: "Strategy & structure",
        title: "Giving practical planning details dedicated navigation space",
        body: "Jachimek Chiropractic elevates the care team and payment plans into top-level navigation items instead of hiding them in fine print. The opening section welcomes new patients with a clear appointment prompt and a direct route to independent Google reviews.",
        points: [
          "Made team profiles and payment plan details first-class navigation destinations.",
          "Addressed new patients directly in the opening appointment call to action.",
          "Linked to independent Google reviews to provide outside patient perspective.",
        ],
      },
      {
        id: "experience",
        phase: "Visitor walkthrough",
        title: "Separating visit planning from deeper wellness reading",
        body: "A prospective patient can meet the team, review payment expectations and call the office with any remaining questions. Readers who want ongoing educational articles can explore the Wellness Journal independently without cluttering the booking flow.",
        points: [
          "Logical flow from care options to team profiles, payment details and booking.",
          "Wellness Journal stays available for deeper reading without distracting new patients.",
          "Direct phone visibility lets returning patients reach the front desk right away.",
        ],
      },
      {
        id: "outcome",
        phase: "The outcome",
        title: "Planning details and appointment booking in one smooth path",
        body: "The site aligns with how real patients make care decisions—putting transparent planning information, independent reviews and scheduling into one cohesive journey while keeping quick phone access for returning clients.",
        points: [
          "Key pre-visit questions answered transparently before the booking step.",
          "Clear separation between patient onboarding and educational blog content.",
          "Faster repeat access for existing patients who already know the office.",
        ],
      },
    ],
    measure: {
      title: "Review aggregate patient journey steps safely",
      body: "Understand which informational pages help visitors move toward booking while keeping all tracking privacy-safe.",
      checkpoints: [
        "Review aggregate booking activity following visits to the team and payment plan pages.",
        "Measure outbound clicks to Google reviews to see how often visitors verify social proof.",
        "Keep analytics strictly aggregated with zero collection of personal health information.",
      ],
    },
  },

  apexadvisorgroup: {
    headline: "Organizing accounting services around the way clients search",
    summary:
      "Analytics-informed navigation for a Tampa accounting firm that pairs core financial services with dedicated industry bookkeeping pages.",
    audience: "Tampa business owners and individuals seeking tax, payroll or bookkeeping help",
    primaryGoal: "Help visitors find task- or industry-specific services and book a meeting",
    focusAreas: [
      "Search & analytics audit",
      "Industry-specific navigation",
      "Multi-channel enquiry options",
    ],
    steps: [
      {
        id: "challenge",
        phase: "The challenge",
        title: "Bridging the gap between firm terminology and client searches",
        body: "Apex Advisor Group serves everyone from individuals filing personal taxes to businesses needing specialized bookkeeping. A contractor searching for a construction bookkeeper and an individual preparing a tax return use very different language—even when both need the same advisory team.",
        points: [
          "Broad service labels often miss industry-specific search queries.",
          "Business owners want reassurance that an accountant understands their sector.",
          "Individuals and businesses need clear routes without sorting through irrelevant offers.",
        ],
      },
      {
        id: "approach",
        phase: "Strategy & structure",
        title: "Auditing search behavior before restructuring the menu",
        body: "A review of website analytics, search terms, social engagement and the firm’s Google listing highlighted a clear mismatch between the keywords the site targeted and the services prospective clients were actually searching for.",
        points: [
          "Audited analytics, search terms and Google Business Profile visibility together.",
          "Identified gaps between targeted site keywords and real prospective client queries.",
          "Restructured service discovery around both core tasks and specific industries.",
        ],
      },
      {
        id: "experience",
        phase: "Visitor walkthrough",
        title: "Finding the right service by task or by industry",
        body: "The navigation presents general services such as payroll and tax preparation right alongside dedicated bookkeeping options for construction, retail, e-commerce and law firms. A contractor can spot their industry directly in the menu, read a relevant page and then choose to email, call or schedule a meeting.",
        points: [
          "Task-based menu paths cover payroll, tax preparation and general advisory.",
          "Industry-specific bookkeeping pages speak directly to construction, retail, e-commerce and law firms.",
          "Flexible contact choices let Tampa clients email, call or book a meeting online.",
        ],
      },
      {
        id: "outcome",
        phase: "The outcome",
        title: "Relevant service discovery aligned with real search intent",
        body: "Prospective clients can locate the exact service they need—whether they think in terms of a task or their industry—and move straight into a conversation with the Tampa advisory team.",
        points: [
          "Closer alignment between search queries, menu labels and landing pages.",
          "Stronger immediate relevance for specialized business bookkeeping leads.",
          "Clear, low-friction options to email, call or book directly.",
        ],
      },
    ],
    measure: {
      title: "Compare industry pages against general service enquiries",
      body: "Verify whether industry-tailored pages attract higher-intent leads than general bookkeeping traffic.",
      checkpoints: [
        "Compare enquiries coming from industry-specific bookkeeping pages against the general bookkeeping page.",
        "Group conversions by search source to track improvements in organic and local discovery.",
        "Compare preference across email, phone and scheduled meeting bookings by visitor type.",
      ],
    },
  },
};
