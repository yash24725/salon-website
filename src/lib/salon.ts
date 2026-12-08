export const salon = {
  name: "Sisters Hair & Beauty Salon",
  street: "Shop No. 3, 237 O R Tambo Parade",
  locality: "North Beach, Durban",
  postcode: "4001",
  phone: "+27 31 368 6722",
  phoneHref: "tel:+27313686722",
  instagram: "https://www.instagram.com/sisterkulsum2012/",
  directions: "https://www.google.com/maps/dir/?api=1&destination=Sisters+Hair+%26+Beauty+Salon%2C+237+O+R+Tambo+Parade%2C+North+Beach%2C+Durban",
} as const;

export const services = [
  {
    id: "hair",
    title: "Hair styling",
    description: "A tidy-up, a bouncy blowout or a fresh style that feels like you.",
    image: "/images/service-hair.jpg",
    alt: "Long brunette hair styled in soft, glossy waves",
  },
  {
    id: "nails",
    title: "Nails & pedicures",
    description: "Fresh polish, neat nails and a pedicure worth slowing down for.",
    image: "/images/service-nails.jpg",
    alt: "Hands with dusty rose polish resting on softly folded linen",
  },
  {
    id: "brows",
    title: "Brows & threading",
    description: "A clean shape and the little details that frame your face.",
    image: "/images/service-brows.jpg",
    alt: "Close-up of a softly defined natural brow",
  },
  {
    id: "makeup",
    title: "Makeup & beauty",
    description: "Soft glam and occasion makeup, with a finish that still feels like you.",
    image: "/images/service-makeup.jpg",
    alt: "A soft makeup brush sweeping across a woman's cheek",
  },
] as const;

export type ServiceId = (typeof services)[number]["id"];

export const timePreferences = [
  { id: "flexible", label: "I'm flexible" },
  { id: "morning", label: "Morning" },
  { id: "afternoon", label: "Afternoon" },
] as const;

const localDate = new Intl.DateTimeFormat("en-ZA", {
  timeZone: "Africa/Johannesburg",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function asLocalDate(date: Date) {
  const parts = localDate.formatToParts(date);
  const part = (type: "year" | "month" | "day") => parts.find((piece) => piece.type === type)?.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

export function bookingDateLimits(now = new Date()) {
  const latest = new Date(now);
  latest.setUTCDate(latest.getUTCDate() + 90);
  return { min: asLocalDate(now), max: asLocalDate(latest) };
}
