/* ==========================================================
   Guest list — edit this file to add / change guests.

   id       unique invitation ID (any string; a UUID is hard to guess).
            Personal link:  https://your-site/?id=<id>
   phone    one number or an array of numbers, any format
            (matched on the last 10 digits). Use '' to allow ID/link only.
   name     shown in the greeting and RSVP messages
   message  optional personal note ('' = config.defaultMessage)
   vip      true / false
   guests   number of people the invitation admits (or null)
   events   event ids from config.js; [] = all events

   Run `node scripts/check.mjs` to validate this list and print each
   guest's personal link.
   ========================================================== */

export default [
  {
    id: '3f2b8c1e-5a47-4d0e-9b6a-1c7e2d8f4a01',
    phone: '+91 98765 43210',
    name: 'Mr. Ramesh Sharma & Family',
    message: 'We cordially invite you to share in our joy as we celebrate the sacred union of our children. Your presence will make this occasion even more special and memorable.',
    vip: true,
    guests: 5,
    events: []
  },
  {
    id: '7a9d4e22-1b3c-4f58-8e6d-0a5c9b2e7f12',
    phone: '9123456780',
    name: 'Dr. Sunita Patel',
    message: 'We look forward to hosting you at our special celebration. Your blessings and presence would mean the world to us.',
    vip: false,
    guests: 2,
    events: ['wedding', 'reception']
  },
  {
    id: 'c15e6f90-8d2a-4b7c-a3e1-6f4d0b9a8c23',
    phone: ['+91 90000 11111', '9222233333'],
    name: 'Mr. & Mrs. Agarwal Family',
    message: 'It would be an honor to have you join us in celebrating this auspicious occasion.',
    vip: true,
    guests: 4,
    events: ['sangeet', 'wedding', 'reception']
  }
];
