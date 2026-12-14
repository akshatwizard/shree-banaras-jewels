// Customer reviews copied word for word from the store's Google Business
// Profile on 14 Dec 2026 (long ones shortened with "…"; only capital letters
// and line breaks tidied, no words changed). Names are shortened
// to first name + initial. Only reviews that describe a real visit in the
// customer's own words were picked. Full list: SITE.gmbUrl.

export const REVIEWS = [
  {
    name: "Pushpak S.",
    rating: 5,
    tags: ["gold", "necklaces", "wedding"],
    text:
      "I had a wonderful experience purchasing a gold necklace from Shree Banaras Jewels. Ram and Manish were incredibly helpful and professional throughout the process. They guided me through the various options and patiently answered all my questions.",
  },
  {
    name: "Rishu R. N.",
    rating: 5,
    tags: ["gold", "making"],
    text:
      "Before visiting, I thought the 5% making charge was just a gimmick, but when I visited, I was surprised by their collection. They have a wide range of designs in both 18K and 22K gold, and all their products come with only a 5% making charge.",
  },
  {
    name: "Shikha S.",
    rating: 5,
    tags: ["store", "wedding"],
    text:
      "Had a great experience here. The store has great selection of jewellery with modern and versatile designs. It’s definitely our one-stop choice for all jewel needs. We were assisted by Kanika ma’am and Tanu, who catered to all our needs.",
  },
  {
    name: "Sanjay M.",
    rating: 5,
    tags: ["diamond", "making"],
    text:
      "Excellent experience! Very friendly and well informed staff highly supportive, above all the making charge @5% is the most attractive reason, a great saving opportunity…",
  },
  {
    name: "Sweta R.",
    rating: 5,
    tags: ["gemstone", "diamond", "silver", "necklaces", "earrings"],
    text:
      "Amazing collection. One stop place for gold, diamond, silver, polki and kundan jewellery. They have the best statement necklaces and earrings.",
  },
  {
    name: "Himanshu S.",
    rating: 5,
    tags: ["store", "custom"],
    text:
      "This is a very good jewellery shop where you can find all kinds of varieties. The staff is very polite… If you order anything here, you get timely delivery. They do a good job on the orders.",
  },
  {
    name: "Proloy D.",
    rating: 5,
    tags: ["gold", "purity"],
    text: "Excellent facility and courteous staffs. Assisted me with purity check of gold ornaments.",
  },
  {
    name: "Ashok P.",
    rating: 4,
    tags: ["wedding", "gold"],
    text:
      "Best jewellery shop in Varanasi! Purity, amazing designs, and transparent 5% making charges. Highly recommended for both bridal and daily wear shopping",
  },
  {
    name: "Surabhi S.",
    rating: 5,
    tags: ["gold", "purity"],
    text:
      "Shree Banaras Jewels gives customers genuine time during selection, there is never a feeling of being rushed. Gold jewellery at Shree Banaras Jewels comes in 22 karat with proper hallmark certification, removing any doubt about purity.",
  },
  {
    name: "Asiya K.",
    rating: 5,
    tags: ["silver"],
    text: "Feeling happy to buy these things. Thanks to Kanika ma'am, Ritu and Pragati. Good silver collection and great price",
  },
  {
    name: "Tanushri S.",
    rating: 4,
    tags: ["custom", "making"],
    text:
      "The collection here is very good and the design is also good. You can customize your jewellery here and all the articles at 5% making charge",
  },
  {
    name: "Amandeep S.",
    rating: 5,
    tags: ["gold", "making"],
    text: "Friendly environment. 5% making charges lowest in purvanchal. 22k jwellery",
  },
];

// Pick reviews whose tags match the page, topped up with general ones.
export function reviewsFor(tags = [], count = 3) {
  const matched = REVIEWS.filter((r) => r.tags.some((t) => tags.includes(t)));
  const rest = REVIEWS.filter((r) => !matched.includes(r));
  return [...matched, ...rest].slice(0, count);
}
