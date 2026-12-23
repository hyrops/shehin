export interface WishItem {
  id: string;
  name: string;
  message: string;
  ts: number;
  likes: number;
}

export const WEDDING = {
  groomShort: 'Shehin',
  groomFull: 'Shehin B.R.',
  groomParents: 'Badarudeen S. & Rajila Beevi E.',
  groomFather: 'Badarudeen S.',
  groomMother: 'Rajila Beevi E.',
  groomAddress: 'Shibin Manzil, Swamimukku, Pulippara P.O.',
  groomHouse: 'Shibin Manzil, Swamimukku',
  groomPost: 'Pulippara P.O.',
  phones: ['7994243482', '9605828817'],

  brideShort: 'Sulekha',
  brideFull: 'Sulekha Azad',
  brideParents: 'Mr. Azad & Mrs. Safiya Azad',
  brideFather: 'Mr. Azad',
  brideMother: 'Mrs. Safiya Azad',
  brideAddress: 'Fathima Manzil, Melvettoor P.O., Varkala',
  brideHouse: 'Fathima Manzil, Melvettoor P.O.',
  bridePost: 'Varkala',

  complimentsFrom: 'Shibin B.R., Najmi, Isha Mehrin',

  bismillahSymbol: '﷽',
  salamText: 'السلام عليكم',
  openingQuote: 'In the name of Allah, the most beneficent and most merciful',

  weekday: 'Sunday',
  dayNumber: '10',
  dayOrdinal: '10th',
  monthShort: 'JAN',
  monthFull: 'January',
  year: '2027',
  displayDate: 'Sunday · 10 January 2027',
  hijriDate: "01st Sha'ban 1448",
  nikkahTimeShort: '12 PM',
  nikkahTimeFull: '12:00 Noon & 12:30 PM',
  partyTimeFull: '10:30 AM onwards',
  partyTimeNote: "Bride & Groom's party starts at 10:30 AM",
  targetIso: '2027-01-10T12:00:00+05:30',

  venueName: 'Kings Convention Centre',
  venueLocation: 'Varkala, Kerala',
  venueShortCity: 'Varkala',
  mapsQuery: 'Kings Convention Centre Varkala Kerala',
  mapsUrl: 'https://maps.app.goo.gl/3r4yG2ZqMYUBUY6Y7?g_st=aw',

  calendarEvent: {
    title: 'Nikkah & Wedding of Shehin B.R. & Sulekha Azad',
    startUtc: '20270110T050000Z', // 10:30 AM IST
    endUtc: '20270110T090000Z', // 2:30 PM IST
    location: 'Kings Convention Centre, Varkala, Kerala',
    details:
      "Nikkah & Wedding of Shehin B.R. (son of Badarudeen S. & Rajila Beevi E.) and Sulekha Azad (daughter of Mr. Azad & Mrs. Safiya Azad) — Sunday, 10th January 2027 (01st Sha'ban 1448). Party starts at 10:30 AM. Nikkah at 12:00 Noon & 12:30 PM. Contact: 7994243482, 9605828817. Map: https://maps.app.goo.gl/3r4yG2ZqMYUBUY6Y7?g_st=aw",
  },

  originalCardPdfUrl: '/assets/aistudio/shehin_300cfc67.pdf',
  originalCardDownloadName: 'Shehin-Sulekha-Wedding-Invitation.pdf',

  heroWideImg: '/src/assets/images/hero_couple_wide_1798030600546.jpg',
  coverPortraitImg: '/src/assets/images/cover_couple_portrait_1798030601898.jpg',
  cartoonBackdropWideImg: '/src/assets/images/cartoon_cloud_backdrop_wide_1798031358552.jpg',
  cartoonBackdropPortraitImg: '/src/assets/images/cartoon_cloud_backdrop_portrait_1798031358463.jpg',
  navyCloudsImg: '/src/assets/images/navy_clouds_bg_1798030600341.jpg',

  song: {
    title: 'Sajni',
    movie: 'Laapataa Ladies',
    artist: 'Arijit Singh',
    youtubeVideoId: '2LZ6BbFSNIQ',
    youtubeUrl: 'https://www.youtube.com/watch?v=2LZ6BbFSNIQ',
  },
} as const;

export const INITIAL_WISHES: WishItem[] = [
  {
    id: 'seed-shibin',
    name: 'Shibin B.R.',
    message:
      'Barakallahu lakuma wa baraka alaikuma. May Allah fill your new home with barakah, serenity, and endless joy.',
    ts: Date.UTC(2026, 11, 20, 10, 30),
    likes: 4,
  },
  {
    id: 'seed-najmi',
    name: 'Najmi',
    message:
      'Heartiest congratulations to dear Shehin and Sulekha! Wishing you both a lifetime of love, mercy, and togetherness.',
    ts: Date.UTC(2026, 11, 18, 15, 15),
    likes: 3,
  },
  {
    id: 'seed-isha',
    name: 'Isha Mehrin',
    message:
      'May your union be blessed in every step ahead. Counting down eagerly to celebrate on 10th January!',
    ts: Date.UTC(2026, 11, 15, 8, 45),
    likes: 2,
  },
];
