/* ============ EDIT YOUR DETAILS HERE ============
   Times are India time: keep the +05:30 at the end. */
export default {
  groom: "Yuvaraj Arrighi",
  bride: "Anukeerthana",
  wedding: "2027-02-11T09:00:00+05:30",
  weddingEnd: "2027-02-11T10:30:00+05:30",
  welcome: "With joyful hearts, our families request the pleasure of your company",
  // Starts on "Open invitation". No music while empty
  music: "music/song.mp3",
  // Photos: put files in the "public/photos" folder, e.g. "photos/groom.jpg"
  groomPhoto: "photos/groom.jpg",
  bridePhoto: "photos/bride.jpg",
  // Hidden while empty
  story: [
    { year: "2026", title: "Where it began", text: "We first met at the Guru Sithanandha Swami Temple, and our story began with a blessing." },
    { year: "1 Nov 2026", title: "We got engaged", text: "With our families beside us, we promised each other a lifetime together." },
    { year: "11 Feb 2027", title: "Now, the wedding", text: "We begin our new life as husband and wife, and we would love to have you with us." }
  ],
  // Held at the venue below unless you add place: "..." and address: "..."
  events: [
    { name: "Reception", at: "2027-02-10T18:30:00+05:30" },
    { name: "Muhurtham", at: "2027-02-11T09:00:00+05:30", until: "2027-02-11T10:30:00+05:30" }
  ],
  // Hidden while empty. Example: ["photos/1.jpg", "photos/2.jpg"]
  photos: ["photos/1.jpg", "photos/2.jpg", "photos/3.jpg", "photos/4.jpg"],
  families: [
    { side: "Groom's parents", people: ["Sivassangarane Arrighi", "Premavathi"] },
    { side: "Bride's parents", people: ["Rajendran", "Pushpa"] }
  ],
  venue: {
    name: "Shree Raja Rajeswari Thirumana Mandabam",
    address: "No 144, 100 Feet East Coast Road, Lawspet, Pondicherry - 605008"
  }
};
