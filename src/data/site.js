// Store facts used across the site. Sources: owner's banners/posters and the
// Google Business Profile (checked 14 Dec 2026). Change them here only.

const PHONE_DISPLAY = "088088 88870";
const PHONE_E164 = "+918808888870";

export const SITE = {
  name: "Shree Banaras Jewels",
  legalName: "Shree Banaras Jewels Private Limited",
  url: "https://www.shreebanarasjewels.com",
  since: 1965,
  tagline: "Trusted Banaras Jeweller",

  phoneDisplay: PHONE_DISPLAY,
  phoneE164: PHONE_E164,
  telLink: `tel:${PHONE_E164}`,
  whatsappNumber: "918808888870",
  email: "digitalsbjbanaras@gmail.com",

  address: {
    line1: "Swastik City Centre",
    line2: "Rathyatra–Sigra Road, Jahumandi",
    city: "Varanasi",
    region: "Uttar Pradesh",
    postalCode: "221002",
    country: "IN",
    full: "Swastik City Centre, Rathyatra–Sigra Road, Jahumandi, Varanasi, Uttar Pradesh 221002",
  },
  geo: { lat: 25.3090003, lng: 82.9904895 },
  hours: "Open every day, 11 AM – 8 PM",
  hoursSchema: ["Mo-Su 11:00-20:00"],

  // Google Business Profile
  gmbUrl: "https://www.google.com/maps?cid=15144115598530685730",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Shree+Banaras+Jewels+Private+Limited%2C+Swastik+City+Centre%2C+Rathyatra+Sigra+Road%2C+Varanasi",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Shree+Banaras+Jewels+Private+Limited,+Swastik+City+Centre,+Varanasi&z=16&output=embed",
  googleRating: 4.8,
  googleReviewCount: 540, // shown as "540+"; profile had 543 on 14 Dec 2026

  social: {
    facebook: "https://www.facebook.com/shreebanarasjewels",
    instagram: "https://www.instagram.com/shreebanarasjewels",
    pinterest: "https://pin.it/7Lj8xZ3be",
    youtube: "https://youtube.com/@shreebanarasjewels5836",
  },
};

export function whatsappLink(message) {
  const text = message || "Hello Shree Banaras Jewels, I would like to visit your Sigra showroom.";
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

// The promises the owner prints on every banner and poster.
export const PROMISES = [
  {
    icon: "%",
    title: "Only 5% making charges",
    text: "On 22K and 18K gold and on diamond jewellery.",
  },
  {
    icon: "HUID",
    title: "HUID hallmarked gold",
    text: "18K and 22K gold, verifiable on the BIS CARE app.",
  },
  {
    icon: "IGI",
    title: "IGI certified diamonds",
    text: "Certified diamond jewellery you can verify.",
  },
  {
    icon: "100%",
    title: "100% exchange on old gold",
    text: "Bring your old gold and upgrade to a new design.",
  },
  {
    icon: "Test",
    title: "Gold testing machine",
    text: "Purity tested in front of you, in the showroom.",
  },
  {
    icon: "IN",
    title: "PAN India shipping",
    text: "Chosen in store or on call, delivered across India.",
  },
];
