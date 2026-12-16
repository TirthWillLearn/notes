// Academy details used by the footer, the About / Classes / FAQ pages and the search-engine data.
// Plain JavaScript (no imports) so the build script in scripts/seo.mjs can read it too. Edit here only.
export const ACADEMY = {
  name: 'Cursor Computers Academy',
  email: 'info@cursorcomputersacademy.in',
  phoneLabel: '+91 91379 31761',
  phoneHref: 'tel:+919137931761',
  phoneE164: '+919137931761',
  // Shown to visitors
  hours: ['Mon – Sat: 9:00 AM – 9:00 PM', 'Sun: 9:00 AM – 1:00 PM'],
  // Same hours for Google (schema.org format)
  hoursSpec: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '21:00' },
    { days: ['Sunday'], opens: '09:00', closes: '13:00' },
  ],
  address: 'Shop No 16, Arihant Darshan CHS Ltd, 90 Feet Rd, above IDBI Bank, Venkatesh Park, Bhayandar West, Mira Bhayandar, Maharashtra 401101',
  addressParts: {
    streetAddress: 'Shop No 16, Arihant Darshan CHS Ltd, 90 Feet Rd, above IDBI Bank, Venkatesh Park',
    addressLocality: 'Bhayandar West, Mira Bhayandar',
    addressRegion: 'Maharashtra',
    postalCode: '401101',
    addressCountry: 'IN',
  },
  // Paste the verified Google Maps share link here. While null, links open a Google Maps search for the address.
  mapsUrl: null,
}

export const MAPS_HREF = ACADEMY.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${ACADEMY.name}, ${ACADEMY.address}`)}`
