import Link from "next/link";
import {
  RiMapPin2Line,
  RiMailLine,
  RiPhoneLine,
  RiArrowRightUpLine,
} from "react-icons/ri";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
  FaBehance,
} from "react-icons/fa6";
import { Logo } from "../Header";
import { FooterTopButton } from "../Shared/ScrollToTop";
import { columns, social } from "./links";

const icons = {
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
  LinkedIn: FaLinkedinIn,
  X: FaXTwitter,
  YouTube: FaYoutube,
  Behance: FaBehance,
};
const offices = [
  {
    city: "Tampa, USA",
    address: "1211 Tech Blvd, Suite 120, Tampa, FL 33619",
    phone: "+1 (509) 592-1745",
    email: "neel@bayshorecommunication.org",
  },
];
export default function Footer() {
  return (
    <footer className="bg-[#19152b] text-slate-300 text-sm border-t-4 border-primary [&_a]:transition-colors [&_a:hover]:text-orange-300">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-5 gap-y-9 py-12 md:grid-cols-3 lg:grid-cols-[1.55fr_1fr_1fr_1fr] lg:gap-10">
          <div className="col-span-full lg:col-span-1">
            <Logo variant="dark" className="h-12 w-auto lg:h-15" />
            <p className="text-slate-300! my-5 max-w-md leading-6">
              Since 2016, Bayshore Communication has helped businesses grow
              through digital marketing, software development, content creation
              and offshore team support.
            </p>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(icons) as (keyof typeof icons)[]).map((name) => {
                const Icon = icons[name];
                return (
                  <a
                    key={name}
                    href={social[name]}
                    aria-label={name}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="size-9 rounded-full grid place-items-center border border-white/20 text-white hover:border-primary"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>
          {(["Services", "More Services", "Quick Links"] as const).map(
            (title) => (
              <div
                key={title}
                className="last:col-span-full md:last:col-span-1"
              >
                <h2 className="mt-0! mb-5! text-white text-lg! after:block after:h-0.5 after:bg-primary after:w-9 after:mt-3">
                  {title}
                </h2>
                <ul
                  className={
                    title === "Quick Links"
                      ? "grid gap-3 grid-cols-2 md:grid-cols-1"
                      : "grid gap-3"
                  }
                >
                  {columns[title].map(([label, url]) => (
                    <li key={label}>
                      <Link
                        href={url}
                        target={url.startsWith("https:") ? "_blank" : undefined}
                        rel={
                          url.startsWith("https:")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="inline-flex items-center gap-1"
                      >
                        {label}
                        {url.startsWith("https://billing") ||
                        url.startsWith("https://docs") ? (
                          <RiArrowRightUpLine size={14} />
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ),
          )}
        </div>
        <div className="py-8 border-y border-white/15">
          {offices.map(({ city, address, phone, email }) => (
            <address key={city} className="not-italic min-w-0">
              <div className="flex items-center text-white font-bold text-lg gap-2">
                <RiMapPin2Line className="text-primary" size={19} />
                {city}
              </div>
              <div className="my-2 leading-6">{address}</div>
              <div className="flex flex-wrap gap-x-5 gap-y-3">
                <a
                  className="flex items-center gap-2"
                  href={"tel:" + phone.replace(/[^+0-9]/g, "")}
                >
                  <RiPhoneLine size={15} className="text-primary" />
                  {phone}
                </a>
                <a
                  className="flex items-center gap-2 min-w-0 break-all"
                  href={"mailto:" + email}
                >
                  <RiMailLine size={15} className="text-primary shrink-0" />
                  {email}
                </a>
              </div>
            </address>
          ))}
        </div>
        <div className="flex flex-wrap gap-4 items-center justify-between py-6 text-xs sm:text-sm">
          <span>
            © {new Date().getFullYear()} Bayshore Communication. All rights
            reserved.
          </span>
          <div className="flex flex-wrap items-center gap-4">
            {columns.Legal.map(([label, url]) => (
              <Link href={url} key={label}>
                {label}
              </Link>
            ))}
            <FooterTopButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
