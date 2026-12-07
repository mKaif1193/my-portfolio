import { DATA } from "@/data/Resume";

/** Calendly link once it exists, otherwise the booking section on the page. */
export const bookHref = DATA.contact.calendly || "#book";

export const founderSocials = [
  DATA.contact.social.GitHub,
  DATA.contact.social.LinkedIn,
  DATA.contact.social.X,
];
