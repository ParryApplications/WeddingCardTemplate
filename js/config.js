/* ==========================================================
   Wedding details — the ONLY file you edit for event content.
   (Guest list lives in guests.csv; see README.)
   Imported by the browser (js/app.js) and by scripts/build.mjs.
   ========================================================== */

export default {
  // Public URL of the deployed site (used to generate personal invite links)
  siteUrl: 'https://weddingcard.parryapplications.com',

  timeZone: 'Asia/Kolkata',

  bride: {
    name: 'Chandrika',
    parents: 'Mr. Naveen Chandra Bhatt\n& Mrs. Lalita Bhatt',
    relation: 'Daughter of',
    photo: 'assets/brideImage.jpeg' // e.g. 'assets/bride.jpg' — leave empty to show a monogram
  },
  groom: {
    name: 'Mohit',
    parents: 'Mr. Anand Kandpal\n& Mrs. Pushpa Kandpal',
    relation: 'Son of',
    photo: 'assets/groomImage.jpeg'
  },

  // Wedding hashtag, shown on the first page and in the footer ('' to hide)
  hashtag: '#MoRika',

  families: 'The Bhatt & Kandpal Families',
  story:
    'Two hearts, two souls, united by destiny and blessed by the divine. Join us as we begin this beautiful journey together.',

  // Shown when a guest's CSV row has no personal message
  defaultMessage:
    'We request the pleasure of your company as we celebrate the sacred union of our children in the bonds of matrimony.',

  // Sticker shown at the bottom of every event card. Set to '' to hide everywhere,
  // or add `food: false` to a single event to hide it there.
  foodLabel: 'Food Available',

  // Events. `id` is what you reference in the "events" column of guests.csv.
  // Use ISO times WITH the timezone offset.
  events: [
    {
      id: 'haldi',
      name: 'Haldi',
      start: '2027-04-17T10:00:00+05:30',
      end: '2027-04-17T14:00:00+05:30',
      venue: 'The Royal Dreams',
      address: 'Gate No. 1, Metro Station, A-1/23, Palam Dabri Main Road, opposite Dashrath Puri Metro Station, Block A, Vijay Enclave, Mahavir Enclave, New Delhi, Delhi, 110045',
      mapUrl: 'https://maps.app.goo.gl/mivPuSTXXGkPiA3H9',
      dress: 'Yellow & pastel'
    },
    {
      id: 'sangeet',
      name: 'Sangeet & Mehendi Night',
      start: '2027-04-17T15:00:00+05:30',
      end: '2027-04-17T23:30:00+05:30',
      venue: 'The Royal Dreams',
      address: 'Gate No. 1, Metro Station, A-1/23, Palam Dabri Main Road, opposite Dashrath Puri Metro Station, Block A, Vijay Enclave, Mahavir Enclave, New Delhi, Delhi, 110045',
      mapUrl: 'https://maps.app.goo.gl/mivPuSTXXGkPiA3H9',
      dress: 'Festive & glamorous'
    },
    {
      id: 'wedding',
      name: 'Wedding Ceremony (Pheras)',
      start: '2027-04-18T19:00:00+05:30',
      end: '2027-04-19T07:00:00+05:30',
      endLabel: 'Under the shade of the stars', // shown instead of the end time (calendar still uses `end`)
      venue: 'The Rosario',
      address: 'RZA1/20, Dabri - Palam Rd, Block A, Vijay Enclave, Mahavir Enclave, New Delhi, Delhi, 110045',
      mapUrl: 'https://maps.app.goo.gl/6Bn4xYBqSoiDpB9q8',
      dress: 'Traditional Indian attire'
    }
  ],

  dressCode: {
    title: 'Traditional Indian Attire',
    suggestion: 'Sarees, lehengas, sherwanis and kurtas are most welcome.'
  },

  rsvp: {
    whatsapp: '919891942008', // country code + number, digits only. '' to hide
    email: 'parryapplications@gmail.com', // '' to hide
    deadline: 'April 15, 2027'
  },

  music: 'assets/music.mp3'
};
