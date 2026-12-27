import { notFound } from "next/navigation";
import { columns } from "@/components/Footer/links";
import Contact from "@/components/Contact";

const content: Record<string, string> = {
  "ui-ux-design":
    "Map the path from a first visit to a completed task. Test wireframes with users, refine the navigation and hand off responsive layouts to developers.",
  "paid-advertising":
    "Plan search and social campaigns around a clear budget. Compare ad variations and track the cost of each qualified enquiry.",
  "social-media-marketing":
    "Build a publishing calendar, prepare posts for each channel and review the conversations and visits they generate.",
  "email-marketing":
    "Group subscribers by interest, write welcome sequences and measure which messages bring customers back.",
  "marketing-automation":
    "Connect forms, email campaigns and your CRM so each new lead reaches the right person with a scheduled follow-up.",
  "content-writing":
    "Turn interviews and research into service pages, articles and product descriptions written for your customers.",
  "digital-pr":
    "Develop a story from company news or original research and pitch it to publications your audience reads.",
  "graphic-design":
    "Create consistent brand assets, from campaign graphics and social templates to sales presentations.",
  "motion-graphic":
    "Use animated typography, illustrations and product screens to explain a feature in a short visual sequence.",
  "video-production":
    "Plan the script and shot list, capture footage and deliver edited videos with captions for each channel.",
  "influencer-marketing":
    "Identify creators who reach your audience, agree on a campaign brief and measure results with tracked links.",
  "marketing-solutions":
    "Review where prospects drop out of your sales process. Build a marketing plan that coordinates search, advertising, content and follow-up.",
  appointment:
    "Request a meeting by email. Include your time zone, two preferred times and what you would like to discuss. A meeting is confirmed only after a reply.",
  career:
    "For career enquiries, email your area of expertise, availability and a link to your portfolio. Mention the role you are interested in.",
  "refer-client":
    "Tell us what kind of help your client needs. Ask their permission before sharing any contact details, or introduce us by email.",
  "marketing-perspectives-form":
    "Describe your audience, current marketing channels and the outcome you want in the project details below.",
  "privacy-policy":
    "This website prepares your project brief in your browser. Opening the email draft passes your name, email and project details to your email app. You decide whether to send it. For questions about information you have shared, or to request access, correction or deletion, contact us by email.",
  "terms-conditions":
    "Using this site indicates acceptance of its terms. Service descriptions are provided for information. Sending a project enquiry does not confirm a booking. Social platforms, the client portal and the portfolio are hosted by third parties. Contact us for the complete terms before engaging a service.",
};
const pages = Object.values(columns)
  .flat()
  .filter(([, url]) => Object.hasOwn(content, url.slice(1)));
export function generateStaticParams() {
  return pages.map(([, url]) => ({ slug: url.slice(1) }));
}
export const dynamicParams = false;
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = pages.find(([, url]) => url === "/" + slug);
  if (!page) notFound();
  const [title] = page;
  const form = slug === "marketing-perspectives-form";
  const legal = columns.Legal.some(([, url]) => url === page[1]);
  return (
    <>
      <main>
        <div className="hero">
          <div className="wrap py-16 lg:py-24">
            <div className="label">
              Bayshore Communication {legal && " · Summary"}
            </div>
            <h1 className="mt-5 mb-6 text-4xl sm:text-6xl tracking-tight font-extrabold">
              {title}
            </h1>
            <p className="max-w-2xl text-lg">{content[slug]}</p>
            {!form && (
              <a
                className="btn mt-8"
                href={
                  "mailto:info@bayshorecommunication.com?subject=" +
                  encodeURIComponent(title)
                }
              >
                {legal ? "Contact us" : "Enquire by email"} →
              </a>
            )}
          </div>
        </div>
        {form && <Contact />}
      </main>
    </>
  );
}
