/*
  ALL SITE TEXT LIVES HERE.
  Edit the values between the quotes, save, commit, push. That's it.
  Empty lists / empty strings hide their section automatically.
*/
window.SITE = {
  name: "Nomernabis",
  role: "Classical guitarist · Top-tier mercenary",
  tagline: "Specialist in solving problems of any complexity.",
  photo: "assets/profile.jpg",
  photoAlt: "Nomernabis and a friend raising their cups",
  dance: "assets/dance.gif",

  // Résumé blocks. Use `text` for a paragraph or `items` for a bullet list.
  resume: [
    { title: "Position", text: "Top-tier mercenary, specialist in solving problems of any complexity." },
    {
      title: "Key achievements",
      items: [
        "Defeated all the Gauls.",
        "Defeated Obelix in a fair one-on-one fight.",
        "Proved his superiority over the strongest warriors of Gaul.",
        "Successfully carried out especially difficult assignments."
      ]
    },
    {
      title: "Professional skills",
      items: [
        "Close combat — expert level.",
        "Tactical thinking and strategic planning.",
        "Working in high-danger conditions.",
        "Defeating opponents of superior physical strength.",
        "Completing tasks of any complexity on deadline."
      ]
    },
    { title: "Personal qualities", text: "Courage, decisiveness, resilience under stress, physical endurance and absolute confidence in his own abilities." },
    { title: "Connections and references", text: "Best friend — the great bard Murad, whose art can inspire an entire army. He personally vouches for Nomernabis's valour and is ready to sing of his feats in his songs." },
    { title: "Professional goal", text: "To become the best mercenary in history and to carry out any assignment that others have failed." }
  ],

  hire: {
    title: "Why hire me?",
    text: "If I could defeat Obelix in a fair fight, your task is a mere trifle for me."
  },

  // e.g. { composer: "Francisco Tárrega", pieces: ["Recuerdos de la Alhambra", "Capricho árabe"] }
  repertoire: [],

  // YouTube links, e.g. { title: "Asturias", url: "https://youtu.be/XXXXXXXXXXX" }
  videos: [],

  // e.g. { date: "2027-03-14", title: "Solo recital", venue: "City Hall", city: "Baku", link: "https://..." }
  // Past dates move to "Past" on their own.
  concerts: [],

  // Fill in whatever applies; leave the rest empty.
  contact: {
    note: "For concerts, collaborations and especially difficult assignments.",
    email: "",
    links: [
      // { label: "Instagram", url: "https://instagram.com/..." },
      // { label: "YouTube", url: "https://youtube.com/@..." }
    ]
  }
};
