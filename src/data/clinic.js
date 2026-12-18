// Central place for clinic details. Verify every value before launch.
export const CLINIC = {
  name: 'Nature Medi-Cure',
  tagline: 'Tradition · Knowledge · Tomorrow',
  doctor: 'Dr. H. Waseem Aathir, B.U.M.S.',
  doctorRole: 'Unani Physician',
  location: 'Pernambut, Tamil Nadu',
  address: {
    street: '12/46 Dada Street',
    locality: 'Pernambut',
    region: 'Tamil Nadu',
    postalCode: '635810',
    country: 'IN',
  },
  addressLine: '12/46 Dada Street, Pernambut, Tamil Nadu 635810',
  // Country code + number, digits only, used for the WhatsApp link.  VERIFY.
  whatsapp: '919786367015',
  phoneDisplay: '+91 97863 67015', // VERIFY
  email: 'naturemedicure7@gmail.com',
  // Google Apps Script web app URL for the booking sheet (see docs/booking-sheet.gs). null = off.
  sheetUrl: 'https://script.google.com/macros/s/AKfycbwQr5yW6CMnWOJusf62gWl9Y4PFR9xuIZt_LodI8pOWC01geeFqEU0AB6u5OGd8wFh2/exec',
  // null = not confirmed yet; the site then asks visitors to call / WhatsApp for timings.
  hours: 'Every day, 7:00 PM to 9:00 PM',
  // Booking slots. PLACEHOLDER until the doctor confirms the real timings.
  // Days use JS weekday numbers: 0 = Sunday ... 6 = Saturday.
  slots: {
    openDays: [0, 1, 2, 3, 4, 5, 6],
    times: ['7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM'], // clinic time 7 PM to 9 PM (confirmed by Dr. Waseem)
    // Dates (YYYY-MM-DD) the doctor is not available, e.g. holidays.
    closedDates: [],
    daysAhead: 14,
  },
}
