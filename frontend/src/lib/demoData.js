export const demoUser = {
  $id: "demo_creator",
  name: "Demo Creator",
  email: "demo@lexographix.studio"
};

export const demoBooks = [
  {
    id: "bk_01",
    title: "Banjul Nights",
    author: "Mariama Jallow",
    status: "approved",
    price: 120,
    currency: "GMD",
    format: "ebook",
    description: "A coastal mystery with a bold Gambian heroine.",
    cover: "Banjul Nights",
    creatorId: "demo_creator"
  },
  {
    id: "bk_02",
    title: "River & Kora",
    author: "S. Touray",
    status: "pending_review",
    price: 85,
    currency: "GMD",
    format: "ebook",
    description: "Poetic essays on rhythm, memory, and craft.",
    cover: "River & Kora",
    creatorId: "demo_creator"
  },
  {
    id: "bk_03",
    title: "Voices of Serrekunda",
    author: "Aminata Ceesay",
    status: "approved",
    price: 150,
    currency: "GMD",
    format: "audiobook",
    description: "An audio journey through street stories.",
    cover: "Voices of Serrekunda",
    creatorId: "demo_creator"
  }
];

export const demoChapters = [
  { id: "ch1", title: "Opening", duration: "06:24" },
  { id: "ch2", title: "The Market", duration: "09:18" },
  { id: "ch3", title: "Night Ferry", duration: "07:02" }
];

export const demoStats = [
  { label: "Total Sales", value: "GMD 24,800" },
  { label: "Active Readers", value: "1,240" },
  { label: "Drafts", value: "6" }
];

export const reviewQueue = [
  { id: "rv1", title: "Salt & Sand", creator: "B. Sarr", submitted: "2026-02-06" },
  { id: "rv2", title: "Kunkujang Folk", creator: "J. Bah", submitted: "2026-02-07" }
];
