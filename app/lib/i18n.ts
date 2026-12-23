// Lightweight custom i18n for Nile Life Trip.
//
// How it works:
// - English is the default locale and keeps unprefixed URLs (/, /tours, ...).
// - Every other locale is prefixed (/es, /fr/tours, /ru, /tr, /de, ...). proxy.ts rewrites
//   the prefixed URL to the unprefixed route and sets the `x-locale` request
//   header, so server components read the locale via getLocale()
//   (app/lib/i18n-server.ts) and client components derive it from the URL
//   prefix via useLocale() (app/lib/i18n-client.ts).
// - Adding a language later: add the code to LOCALES,
//   LOCALE_NAMES and PREFIXED_LOCALES below, add a dictionary with the same
//   keys, and add the code to the matcher list in proxy.ts. Nothing else.
//
// Tour/blog/hero content from Supabase is NOT translated here; it stays in
// English until the content-translation phase. Only static UI strings live
// in these dictionaries.

export const LOCALES = ["en", "es", "fr", "ru", "tr", "de"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

// Locales that appear as a URL prefix. English never does.
export const PREFIXED_LOCALES: Locale[] = ["es", "fr", "ru", "tr", "de"];

export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  es: "Español",
  fr: "Français",
  ru: "Русский",
  tr: "Türkçe",
  de: "Deutsch",
};

export function isLocale(value: string | null | undefined): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

// Locale from a pathname: "/es/tours" -> "es", "/tours" -> "en".
export function localeFromPathname(pathname: string | null | undefined): Locale {
  if (!pathname) return DEFAULT_LOCALE;
  const first = pathname.split("/")[1];
  return isLocale(first) && first !== DEFAULT_LOCALE ? first : DEFAULT_LOCALE;
}

// Pathname without its locale prefix: "/es/tours" -> "/tours", "/es" -> "/".
export function stripLocale(pathname: string): string {
  const locale = localeFromPathname(pathname);
  if (locale === DEFAULT_LOCALE) return pathname || "/";
  const rest = pathname.slice(locale.length + 1);
  return rest === "" ? "/" : rest;
}

// Prefix an internal path for a locale, preserving query string and hash.
// localePath("es", "/tours?filter=Nile%20Cruise") -> "/es/tours?filter=..."
// External URLs, mailto:, tel: and #anchors are returned unchanged.
export function localePath(locale: Locale, path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const clean = stripLocale(path);
  if (locale === DEFAULT_LOCALE) return clean;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

// City/place names as shown in UI chrome (filter cards, badges, headings).
// Unknown names (e.g. from the database) fall back to the original.
const PLACE_NAMES: Record<string, Partial<Record<Locale, string>>> = {
  Cairo: { es: "El Cairo", fr: "Le Caire", ru: "Каир", tr: "Kahire", de: "Kairo" },
  Alexandria: { es: "Alejandría", fr: "Alexandrie", ru: "Александрия", tr: "İskenderiye", de: "Alexandria" },
  "Nile Cruise": { es: "Crucero por el Nilo", fr: "Croisière sur le Nil", ru: "Круиз по Нилу", tr: "Nil turu", de: "Nilkreuzfahrt" },
  Giza: { es: "Guiza", fr: "Guizeh", ru: "Гиза", tr: "Giza", de: "Gizeh" },
  Fayoum: { es: "Fayún", fr: "Fayoum", ru: "Файюм", tr: "Fayyum", de: "Fayyum" },
  "Dinner Cruise": { es: "Crucero con cena", fr: "Croisière-dîner", ru: "Ужин-круиз", tr: "Akşam yemekli Nil turu", de: "Abendessen-Kreuzfahrt" },
};

export function placeName(locale: Locale, name: string): string {
  return PLACE_NAMES[name]?.[locale] ?? name;
}

// WhatsApp prefilled messages, per locale. The source tag with the domain
// must stay so the team can tell website leads from social-media leads.
export function whatsappGeneralUrl(locale: Locale): string {
  const text =
    locale === "es"
      ? "Hola Nile Life Trip, llegué desde su página web (nilelifetrip.com). Necesito ayuda para planificar mi viaje."
      : locale === "fr"
        ? "Bonjour Nile Life Trip, je vous ai trouvé sur votre site web (nilelifetrip.com). J’ai besoin d’aide pour planifier mon voyage."
        : locale === "ru"
          ? "Здравствуйте, Nile Life Trip! Я нашёл вас на вашем сайте (nilelifetrip.com). Мне нужна помощь в планировании поездки."
          : locale === "tr"
            ? "Merhaba Nile Life Trip, sizi web sitenizden buldum (nilelifetrip.com). Seyahatimi planlamak için yardıma ihtiyacım var."
            : locale === "de"
              ? "Hallo Nile Life Trip, ich habe Sie gefunden (über Ihre Website nilelifetrip.com). Ich brauche Hilfe bei der Planung meiner Reise."
              : "Hello Nile Life Trip, I found you on your website (nilelifetrip.com). I need help planning my trip.";
  return `https://wa.me/201226036805?text=${encodeURIComponent(text)}`;
}

export function whatsappTourUrl(locale: Locale, title: string, price: number): string {
  const text =
    locale === "es"
      ? `Hola Nile Life Trip, quiero reservar: ${title} - $${price} (desde su página web nilelifetrip.com)`
      : locale === "fr"
        ? `Bonjour Nile Life Trip, je souhaite réserver : ${title} - ${price} $ (depuis votre site web nilelifetrip.com)`
        : locale === "ru"
          ? `Здравствуйте, Nile Life Trip! Хочу забронировать: ${title} - $${price} (с вашего сайта nilelifetrip.com)`
          : locale === "tr"
            ? `Merhaba Nile Life Trip, rezervasyon yapmak istiyorum: ${title} - $${price} (web siteniz nilelifetrip.com üzerinden)`
            : locale === "de"
              ? `Hallo Nile Life Trip, ich möchte buchen: ${title} - $${price} (über Ihre Website nilelifetrip.com)`
              : `Hello Nile Life Trip, I want to book: ${title} - $${price} (from your website nilelifetrip.com)`;
  return `https://wa.me/201226036805?text=${encodeURIComponent(text)}`;
}

type Dictionary = Record<string, string>;

const en: Dictionary = {
  // Header / navigation
  "nav.home": "Home",
  "nav.tours": "Tours",
  "nav.gallery": "Gallery",
  "nav.blog": "Blog",
  "nav.contact": "Contact",
  "nav.about": "About",
  "nav.myBooking": "🎫 My Booking",
  "nav.search": "Search",
  "nav.menu": "Menu",
  "nav.language": "Language",
  "header.hours": "⏰ Daily 9:00 AM – 10:00 PM",

  // Footer
  "footer.tagline": "See Egypt in One Perfect Day — private day tours in Cairo, Giza and Alexandria, plus Nile dinner cruises.",
  "footer.chatWhatsApp": "💬 Chat on WhatsApp",
  "footer.payment": "💳 We accept Visa, Mastercard & cash on arrival",
  "footer.explore": "Explore",
  "footer.allTours": "All Tours",
  "footer.aboutUs": "About Us",
  "footer.contactUs": "Contact Us",
  "footer.popularTours": "Popular Tours",
  "footer.popular.giza": "Giza, Saqqara & Memphis",
  "footer.popular.alexandria": "Alexandria Day Tour",
  "footer.popular.cruise": "Nile Dinner Cruise",
  "footer.contact": "Contact",
  "footer.location": "📍 Cairo, Giza & Alexandria",
  "footer.hours": "⏰ Daily, 9:00 AM – 10:00 PM",
  "footer.rights": "© 2026 Nile Life Trip — See Egypt in One Perfect Day. All rights reserved.",
  "footer.nileSunset": "Nile sunset",

  // Shared
  "common.browseTours": "Browse Tours",
  "common.chatWhatsApp": "Chat on WhatsApp",
  "common.details": "Details →",
  "common.from": "From",
  "common.perPerson": "/ person",
  "common.topRated": "Top rated",
  "common.tagline": "See Egypt in One Perfect Day",
  "common.close": "Close",

  // Hero
  "hero.eyebrow": "Cairo • Giza • Alexandria • Nile Cruises",
  "hero.lovedByGuests": "★ 5.0 — Loved by our guests",
  "hero.guestRating": "Guest rating",
  "hero.dayToursCruises": "Day tours & cruises",
  "hero.happyGuests": "Happy guests",
  "hero.guideLanguages": "Guide languages",
  "hero.slide": "Slide {n}",
  "hero.previousSlide": "Previous slide",
  "hero.nextSlide": "Next slide",
  "hero.fallback1.title": "See Egypt in One Perfect Day",
  "hero.fallback1.subtitle": "Private day tours and Nile dinner cruises, with a local guide and WhatsApp confirmation.",
  "hero.fallback2.title": "Giza Pyramids Day Tour",
  "hero.fallback2.subtitle": "Pyramids, Sphinx and the Valley Temple with a local guide.",
  "hero.fallback3.title": "Nile Dinner Cruise",
  "hero.fallback3.subtitle": "Dinner and a show on the Nile at night.",
  "hero.fallback4.title": "Alexandria Day Tour",
  "hero.fallback4.subtitle": "Qaitbay Citadel and the Corniche by the sea.",

  // Choose your day
  "choose.eyebrow": "CHOOSE YOUR DAY",
  "choose.title": "Pick the day you will never forget",
  "choose.subtitle": "Four ways to see Egypt in one perfect day — tap a photo and start your trip.",
  "choose.explore": "Explore →",
  "choose.giza.title": "Giza Day",
  "choose.giza.text": "Pyramids, Sphinx and the Valley Temple",
  "choose.cairo.title": "Cairo Day",
  "choose.cairo.text": "Old Cairo, the Citadel and Khan El-Khalili",
  "choose.alexandria.title": "Alexandria Day",
  "choose.alexandria.text": "Qaitbay Citadel and the Corniche by the sea",
  "choose.cruise.title": "Nile Cruise",
  "choose.cruise.text": "Dinner and a show on the Nile at night",

  // Popular tours
  "popular.eyebrow": "POPULAR TOURS",
  "popular.title": "Our guests love these days",
  "popular.subtitle": "Private day tours and Nile cruises, with a local guide and WhatsApp confirmation.",
  "popular.imageAlt": "Giza Pyramids",

  // Gallery
  "gallery.eyebrow": "GALLERY",
  "gallery.title": "See Egypt through our guests' eyes",
  "gallery.subtitle": "Tap a place to see all its photos.",
  "gallery.photosComingSoon": "Photos coming soon",
  "gallery.photoCount": "{count} photos",
  "gallery.photoCountOne": "1 photo",
  "gallery.allPhotos": "All photos",
  "gallery.placePhotos": "{place} photos",
  "gallery.backToAll": "← Back to all places",
  "gallery.noPhotos": "No photos for this place yet.",
  "gallery.showMore": "Show more photos ({count} left)",
  "gallery.photoAlt": "Gallery photo",

  // Why us
  "why.eyebrow": "WHY NILE LIFE TRIP?",
  "why.title": "Travel with people who love Egypt",
  "why.guide.title": "Local guide, your language",
  "why.guide.text": "Explore with a local guide in English, Spanish, French, Russian or Turkish.",
  "why.whatsapp.title": "WhatsApp confirmation",
  "why.whatsapp.text": "We confirm your booking on WhatsApp, step by step.",
  "why.deposit.title": "Pay a deposit only",
  "why.deposit.text": "You pay part of the amount as a deposit, and the rest on the day.",

  // Booking steps
  "steps.eyebrow": "HOW BOOKING WORKS",
  "steps.title": "Book in 3 easy steps",
  "steps.1.title": "Send your request",
  "steps.1.text": "Fill the booking form on the tour page.",
  "steps.2.title": "We confirm on WhatsApp",
  "steps.2.text": "We reply on WhatsApp and agree the day with you.",
  "steps.3.title": "Pay a deposit",
  "steps.3.text": "You transfer part of the amount as a deposit, and the rest on the day.",

  // Reviews (home)
  "reviews.eyebrow": "WHAT OUR GUESTS SAY",
  "reviews.title": "Loved by our guests",
  "reviews.fromRealGuests": "★ 5.0 — from real booked guests",
  "reviews.noneYet": "No reviews yet — be the first to share your day.",
  "reviews.imageAlt": "Nile dinner cruise",

  // About section (home)
  "aboutSection.eyebrow": "ABOUT US",
  "aboutSection.title": "We help you see Egypt in one perfect day",
  "aboutSection.text": "One day in Egypt should feel like a story, not a checklist. We take you to the Pyramids of Giza, the streets of Old Cairo, the sea of Alexandria, and a dinner cruise on the Nile — with a local guide who loves this country as much as you will.",
  "aboutSection.point1": "✓ Local guides who know every story",
  "aboutSection.point2": "✓ Private days, no crowded buses",
  "aboutSection.point3": "✓ Pay a deposit only, rest on the day",
  "aboutSection.more": "More About Us →",

  // Blog section (home)
  "blogSection.eyebrow": "FROM OUR BLOG",
  "blogSection.title": "Stories from Egypt",
  "blogSection.viewAll": "View All Articles →",

  // FAQ
  "faq.eyebrow": "QUESTIONS?",
  "faq.title": "Frequently asked questions",
  "faq.1.q": "How do I book a tour?",
  "faq.1.a": "Fill the booking form on the tour page, or message us on WhatsApp. We confirm the day with you and agree on the details.",
  "faq.2.q": "How do I pay?",
  "faq.2.a": "You transfer part of the amount as a deposit, and pay the rest on the day of the tour. No online payment is needed.",
  "faq.3.q": "Is the tour private?",
  "faq.3.a": "Yes, our day tours are private — just you, your group and your local guide.",
  "faq.4.q": "What is included in the price?",
  "faq.4.a": "A local guide, private transport and entrance tickets are included. Personal expenses and tips are not included.",
  "faq.5.q": "Can I change my booking date?",
  "faq.5.a": "Yes, message us on WhatsApp and we will move your booking to another day if it is available.",

  // Contact section (home)
  "contactSection.eyebrow": "CONTACT US",
  "contactSection.title": "Let's plan your perfect day",
  "contactSection.text": "Have a question about a tour or a cruise? Message us on WhatsApp and we reply to confirm your day, step by step.",
  "contactSection.hours": "⏰ Every day, 9:00 AM – 10:00 PM",
  "contactSection.location": "📍 Cairo, Giza and Alexandria",
  "contactSection.contactPage": "Contact Page →",

  // Final CTA (currently unused on home, kept translated)
  "finalCta.title": "Ready for your perfect day?",
  "finalCta.text": "Browse our tours, pick your day in Egypt, and we confirm everything on WhatsApp.",

  // Search overlay
  "search.placeholder": "Search tours and stories…",
  "search.close": "Close search",
  "search.tour": "Tour",
  "search.blog": "Blog",
  "search.noResults": "No results for “{query}” yet.",
  "search.typeMore": "Type at least 2 letters — try “Giza” or “Nile”.",

  // Tours page
  "tours.eyebrow": "OUR TOURS",
  "tours.title": "Where to today?",
  "tours.subtitle": "Day tours in Cairo, Giza and Alexandria, plus Nile dinner cruises — private guide, hotel pickup, and WhatsApp confirmation.",
  "tours.pickCity": "Pick a city below, or use the filters to find your perfect day.",
  "tours.loadError.title": "Could not load tours",
  "tours.loadError.text": "Please try again later.",
  "tours.imageAlt": "Nile cruise at sunset",

  // Tours filter
  "filter.giza.text": "Pyramids & Sphinx",
  "filter.cairo.text": "Old Cairo & Citadel",
  "filter.alexandria.text": "Sea & history",
  "filter.cruise.text": "Dinner on the Nile",
  "filter.fayoum.text": "Waterfalls & nature",
  "filter.tourCount": "{count} tours",
  "filter.tourCountOne": "1 tour",
  "filter.tapToClear": "Tap to clear",
  "filter.tapToFilter": "Tap to filter",
  "filter.destination": "Destination",
  "filter.allDestinations": "All destinations",
  "filter.duration": "Duration",
  "filter.any": "Any",
  "filter.halfDay": "Half day",
  "filter.fullDay": "Full day",
  "filter.maxPrice": "Max price: ${price}",
  "filter.showing": "Showing {shown} of {total} tours",
  "filter.showingIn": "Showing {shown} of {total} tours in {city}",
  "filter.privateGuidePickup": "Private guide • Hotel pickup",
  "filter.noMatch": "No tours match these filters yet. Try a higher max price or another city.",

  // Tour details
  "tour.backToTours": "← Back to Tours",
  "tour.notFound": "Tour not found",
  "tour.lovedByGuests": "★ {rating} — Loved by our guests",
  "tour.aboutThisTour": "ABOUT THIS TOUR",
  "tour.included": "Included",
  "tour.excluded": "Excluded",
  "tour.whatsappToBook": "WhatsApp to Book",
  "tour.guideLanguages": "🌍 Guide available in English, Spanish, French, Russian & Turkish",
  "tour.photo": "Photo {n}",

  // Booking form
  "booking.title": "Book this tour",
  "booking.yourName": "Your name",
  "booking.whatsappNumber": "WhatsApp number",
  "booking.date": "Date",
  "booking.guests": "Guests",
  "booking.send": "Send booking request",
  "booking.error": "Could not send your booking. Please try again.",
  "booking.success": "Thanks {name}! Your booking request for {title} on {date} for {guests} guests was received. Your booking code is {code} — keep it to follow your trip on the My Booking page. We will contact you on WhatsApp to confirm.",

  // Review form + list
  "review.title": "Leave a review",
  "review.namePlaceholder": "Your name, as in your booking",
  "review.yourRating": "Your rating",
  "review.star": "{n} star",
  "review.stars": "{n} stars",
  "review.commentPlaceholder": "How was your day?",
  "review.photoOptional": "Your photo (optional)",
  "review.send": "Send review",
  "review.onlyBooked": "Sorry, only customers who booked this tour can leave a review.",
  "review.uploadError": "Could not upload your photo: {message}",
  "review.sendError": "Could not send your review: {message}",
  "review.success": "Thanks {name}! Your review was received and is waiting for approval.",
  "review.listTitle": "Reviews",
  "review.noneYet": "No reviews yet.",

  // Blog page
  "blog.eyebrow": "STORIES & TRAVEL TIPS",
  "blog.title": "Our Blog",
  "blog.subtitle": "Travel stories, tips and food from our days in Cairo, Giza, Alexandria and the Nile.",
  "blog.noArticles": "No articles yet. Add your first article from the admin dashboard.",
  "blog.searchPlaceholder": "Search stories…",
  "blog.all": "All",
  "blog.noMatch": "No articles match your search yet.",
  "blog.featured": "Featured",
  "blog.latestStory": "LATEST STORY",
  "blog.readStory": "Read the story →",
  "blog.backToBlog": "← Back to Blog",
  "blog.readyTitle": "Ready to live this story?",
  "blog.readyText": "Book the tour behind this article, with a local guide and WhatsApp confirmation.",
  "blog.bookThisTour": "Book this tour →",
  "blog.sidebarText": "Private day tours and Nile dinner cruises with a local guide.",
  "blog.moreStories": "More stories",

  // About page
  "about.eyebrow": "ABOUT NILE LIFE TRIP",
  "about.title": "Egypt, the way locals live it",
  "about.intro": "Nile Life Trip started with a simple idea: one day in Egypt should feel like a story, not a checklist. We take you to the Pyramids of Giza, the streets of Old Cairo, the sea of Alexandria, and a dinner cruise on the Nile — with a local guide who loves this country as much as you will.",
  "about.contactUs": "Contact Us",
  "about.howItWorks": "HOW IT WORKS",
  "about.fourSteps": "Your day, in four steps",
  "about.step1.title": "Message us on WhatsApp",
  "about.step1.text": "Tell us your date, group size and the day you dream of. We reply every day, 9:00 AM – 10:00 PM Cairo time.",
  "about.step2.title": "Agree everything upfront",
  "about.step2.text": "Clear price, private guide and hotel pickup in Cairo or Giza. You pay a deposit only to confirm, and the rest on the day.",
  "about.step3.title": "Your guide meets you",
  "about.step3.text": "A local guide who was born here meets you at your hotel — no crowded buses, no rushing, your day at your pace.",
  "about.step4.title": "Live the perfect day",
  "about.step4.text": "Pyramids, Old Cairo, Alexandria or a dinner cruise on the Nile, with WhatsApp support from the first message to the last stop.",
  "about.photo.nile": "The Nile",
  "about.photo.cairoDays": "Cairo days",

  // Contact page + form
  "contact.eyebrow": "CONTACT US",
  "contact.title": "Let's plan your perfect day",
  "contact.subtitle": "Have a question about a tour or a cruise? Message us on WhatsApp and we reply to confirm your day, step by step.",
  "contact.whatsappTitle": "💬 WhatsApp — fastest way",
  "contact.whatsappText": "Chat with us, tell us your date and group size, and we confirm your tour.",
  "contact.whereTitle": "📍 Where we operate",
  "contact.whereText": "Day tours in Cairo, Giza and Alexandria, plus Nile dinner cruises in Cairo. Pick-up from your hotel in Cairo or Giza.",
  "contact.whenTitle": "⏰ When we reply",
  "contact.whenText": "Every day, 9:00 AM – 10:00 PM (Cairo time). We usually reply within an hour on WhatsApp.",
  "contact.browseTours": "Browse Tours →",
  "contactForm.title": "Send us a message",
  "contactForm.name": "Your name",
  "contactForm.whatsapp": "WhatsApp number",
  "contactForm.message": "Your message — date, group size, questions...",
  "contactForm.send": "Send message",
  "contactForm.replyNote": "We reply by WhatsApp and email.",
  "contactForm.error": "Could not send your message. Please try WhatsApp instead.",
  "contactForm.success": "Thanks {name}! Your message was received. We will reply soon.",
  "contactForm.tour.giza": "Giza Pyramids Day Tour",
  "contactForm.tour.cairo": "Cairo Old City Tour",
  "contactForm.tour.alexandria": "Alexandria Day Tour",
  "contactForm.tour.cruise": "Nile Dinner Cruise",
  "contactForm.tour.other": "Something else",

  // Gallery page
  "galleryPage.title": "Egypt through our guests' eyes",
  "galleryPage.subtitle": "Real moments from Giza, Cairo, Alexandria and the Nile. Tap a place to see its photos.",
  "galleryPage.imageAlt": "Alexandria harbour",

  // My Booking page
  "myBooking.eyebrow": "MY BOOKING",
  "myBooking.title": "Your trip, step by step",
  "myBooking.subtitle": "Enter your booking code OR your WhatsApp number — one of them is enough — to see your trip details, deposit and what is left to pay.",
  "myBooking.code": "Booking code",
  "myBooking.or": "— OR —",
  "myBooking.whatsapp": "WhatsApp number",
  "myBooking.searching": "Searching…",
  "myBooking.show": "Show my booking",
  "myBooking.enterOne": "Enter your booking code or your WhatsApp number — one of them is enough.",
  "myBooking.notFound": "We could not find a booking with this code or phone number. Check it and try again, or message us on WhatsApp.",
  "myBooking.guests": "{count} guests",
  "myBooking.codeLabel": "Code",
  "myBooking.total": "Total",
  "myBooking.depositPaid": "Deposit paid",
  "myBooking.leftToPay": "Left to pay",
  "myBooking.carComing": "🚗 Your car has left and is coming to meet you. Please be ready at your hotel pickup point.",
  "myBooking.status.pending": "⏳ Waiting for confirmation",
  "myBooking.status.confirmed": "✅ Confirmed",
  "myBooking.status.car_on_way": "🚗 Your car is on the way",
  "myBooking.status.completed": "🎉 Trip completed",
  "myBooking.status.cancelled": "❌ Cancelled",

  // 404
  "notFound.title": "Page not found",
  "notFound.text": "Sorry, this page does not exist.",
  "notFound.backHome": "Back to home",
  // Metadata (SEO titles/descriptions)
  "meta.home.title": "Nile Life Trip | Day Tours, Half-Day Tours & Nile Dinner Cruises",
  "meta.home.description": "Private day tours and half-day tours in Cairo, Giza, Alexandria and Fayoum, plus Nile dinner cruises. Local guide, hotel pickup and WhatsApp confirmation.",
  "meta.tours.title": "Day Tours, Half-Day Tours & Nile Cruises",
  "meta.tours.description": "Browse private day tours and half-day tours in Cairo, Giza, Alexandria and Fayoum, plus Nile dinner cruises. Hotel pickup and WhatsApp confirmation.",
  "meta.blog.title": "Blog | Nile Life Trip",
  "meta.blog.description": "Travel stories from Egypt: Giza, Cairo, Alexandria and the Nile.",
  "meta.about.title": "About Us",
  "meta.about.description": "Nile Life Trip specialises in private day tours, half-day tours and Nile dinner cruises in Cairo, Giza, Alexandria and Fayoum.",
  "meta.contact.title": "Contact Us",
  "meta.contact.description": "Message Nile Life Trip on WhatsApp to plan your private day tour in Cairo, Giza, Alexandria or Fayoum, or your Nile dinner cruise.",
  "meta.gallery.title": "Gallery | Nile Life Trip",
  "meta.gallery.description": "Photos from our day tours in Giza, Cairo, Alexandria and Nile dinner cruises.",
  "meta.tourNotFound.title": "Tour not found | Nile Life Trip",
  "meta.tourNotFound.description": "This tour does not exist.",
  "common.readTime": "{n} min read",
};

const es: Dictionary = {
  // Header / navigation
  "nav.home": "Inicio",
  "nav.tours": "Excursiones",
  "nav.gallery": "Galería",
  "nav.blog": "Blog",
  "nav.contact": "Contacto",
  "nav.about": "Nosotros",
  "nav.myBooking": "🎫 Mi reserva",
  "nav.search": "Buscar",
  "nav.menu": "Menú",
  "nav.language": "Idioma",
  "header.hours": "⏰ Todos los días, 9:00–22:00",

  // Footer
  "footer.tagline": "Descubre Egipto en un día perfecto: excursiones privadas de un día en El Cairo, Guiza y Alejandría, además de cruceros con cena por el Nilo.",
  "footer.chatWhatsApp": "💬 Chatea por WhatsApp",
  "footer.payment": "💳 Aceptamos Visa, Mastercard y efectivo a la llegada",
  "footer.explore": "Explorar",
  "footer.allTours": "Todas las excursiones",
  "footer.aboutUs": "Sobre nosotros",
  "footer.contactUs": "Contáctanos",
  "footer.popularTours": "Excursiones populares",
  "footer.popular.giza": "Guiza, Saqqara y Menfis",
  "footer.popular.alexandria": "Excursión de un día a Alejandría",
  "footer.popular.cruise": "Crucero con cena por el Nilo",
  "footer.contact": "Contacto",
  "footer.location": "📍 El Cairo, Guiza y Alejandría",
  "footer.hours": "⏰ Todos los días, 9:00–22:00",
  "footer.rights": "© 2026 Nile Life Trip — Descubre Egipto en un día perfecto. Todos los derechos reservados.",
  "footer.nileSunset": "Atardecer en el Nilo",

  // Shared
  "common.browseTours": "Ver excursiones",
  "common.chatWhatsApp": "Chatea por WhatsApp",
  "common.details": "Detalles →",
  "common.from": "Desde",
  "common.perPerson": "/ persona",
  "common.topRated": "Muy valorada",
  "common.tagline": "Descubre Egipto en un día perfecto",
  "common.close": "Cerrar",

  // Hero
  "hero.eyebrow": "El Cairo • Guiza • Alejandría • Cruceros por el Nilo",
  "hero.lovedByGuests": "★ 5,0 — Nuestros huéspedes nos adoran",
  "hero.guestRating": "Valoración de huéspedes",
  "hero.dayToursCruises": "Excursiones y cruceros",
  "hero.happyGuests": "Huéspedes felices",
  "hero.guideLanguages": "Idiomas de guía",
  "hero.slide": "Diapositiva {n}",
  "hero.previousSlide": "Diapositiva anterior",
  "hero.nextSlide": "Diapositiva siguiente",
  "hero.fallback1.title": "Descubre Egipto en un día perfecto",
  "hero.fallback1.subtitle": "Excursiones privadas de un día y cruceros con cena por el Nilo, con guía local y confirmación por WhatsApp.",
  "hero.fallback2.title": "Excursión a las Pirámides de Guiza",
  "hero.fallback2.subtitle": "Pirámides, Esfinge y Templo del Valle con un guía local.",
  "hero.fallback3.title": "Crucero con cena por el Nilo",
  "hero.fallback3.subtitle": "Cena y espectáculo en el Nilo por la noche.",
  "hero.fallback4.title": "Excursión de un día a Alejandría",
  "hero.fallback4.subtitle": "Ciudadela de Qaitbay y la Corniche junto al mar.",

  // Choose your day
  "choose.eyebrow": "ELIGE TU DÍA",
  "choose.title": "Elige el día que nunca olvidarás",
  "choose.subtitle": "Cuatro formas de ver Egipto en un día perfecto: toca una foto y empieza tu viaje.",
  "choose.explore": "Explorar →",
  "choose.giza.title": "Día en Guiza",
  "choose.giza.text": "Pirámides, Esfinge y Templo del Valle",
  "choose.cairo.title": "Día en El Cairo",
  "choose.cairo.text": "El Cairo antiguo, la Ciudadela y Jan el-Jalili",
  "choose.alexandria.title": "Día en Alejandría",
  "choose.alexandria.text": "Ciudadela de Qaitbay y la Corniche junto al mar",
  "choose.cruise.title": "Crucero por el Nilo",
  "choose.cruise.text": "Cena y espectáculo en el Nilo por la noche",

  // Popular tours
  "popular.eyebrow": "EXCURSIONES POPULARES",
  "popular.title": "A nuestros huéspedes les encantan estos días",
  "popular.subtitle": "Excursiones privadas de un día y cruceros por el Nilo, con guía local y confirmación por WhatsApp.",
  "popular.imageAlt": "Pirámides de Guiza",

  // Gallery
  "gallery.eyebrow": "GALERÍA",
  "gallery.title": "Egipto a través de los ojos de nuestros huéspedes",
  "gallery.subtitle": "Toca un lugar para ver todas sus fotos.",
  "gallery.photosComingSoon": "Fotos próximamente",
  "gallery.photoCount": "{count} fotos",
  "gallery.photoCountOne": "1 foto",
  "gallery.allPhotos": "Todas las fotos",
  "gallery.placePhotos": "Fotos de {place}",
  "gallery.backToAll": "← Volver a todos los lugares",
  "gallery.noPhotos": "Aún no hay fotos de este lugar.",
  "gallery.showMore": "Mostrar más fotos (quedan {count})",
  "gallery.photoAlt": "Foto de la galería",

  // Why us
  "why.eyebrow": "¿POR QUÉ NILE LIFE TRIP?",
  "why.title": "Viaja con gente que ama Egipto",
  "why.guide.title": "Guía local, en tu idioma",
  "why.guide.text": "Explora con un guía local en inglés, español, francés, ruso o turco.",
  "why.whatsapp.title": "Confirmación por WhatsApp",
  "why.whatsapp.text": "Confirmamos tu reserva por WhatsApp, paso a paso.",
  "why.deposit.title": "Paga solo un depósito",
  "why.deposit.text": "Pagas una parte como depósito y el resto el día de la excursión.",

  // Booking steps
  "steps.eyebrow": "CÓMO FUNCIONA LA RESERVA",
  "steps.title": "Reserva en 3 pasos fáciles",
  "steps.1.title": "Envía tu solicitud",
  "steps.1.text": "Completa el formulario de reserva en la página de la excursión.",
  "steps.2.title": "Confirmamos por WhatsApp",
  "steps.2.text": "Te respondemos por WhatsApp y acordamos el día contigo.",
  "steps.3.title": "Paga un depósito",
  "steps.3.text": "Transfieres una parte como depósito y pagas el resto el día de la excursión.",

  // Reviews (home)
  "reviews.eyebrow": "LO QUE DICEN NUESTROS HUÉSPEDES",
  "reviews.title": "Nuestros huéspedes nos adoran",
  "reviews.fromRealGuests": "★ 5,0 — de huéspedes reales que reservaron",
  "reviews.noneYet": "Aún no hay reseñas: sé el primero en compartir tu día.",
  "reviews.imageAlt": "Crucero con cena por el Nilo",

  // About section (home)
  "aboutSection.eyebrow": "SOBRE NOSOTROS",
  "aboutSection.title": "Te ayudamos a ver Egipto en un día perfecto",
  "aboutSection.text": "Un día en Egipto debería sentirse como una historia, no como una lista. Te llevamos a las Pirámides de Guiza, las calles del Cairo antiguo, el mar de Alejandría y un crucero con cena por el Nilo, con un guía local que ama este país tanto como tú lo amarás.",
  "aboutSection.point1": "✓ Guías locales que conocen cada historia",
  "aboutSection.point2": "✓ Días privados, sin autobuses llenos",
  "aboutSection.point3": "✓ Paga solo un depósito, el resto el mismo día",
  "aboutSection.more": "Más sobre nosotros →",

  // Blog section (home)
  "blogSection.eyebrow": "DE NUESTRO BLOG",
  "blogSection.title": "Historias de Egipto",
  "blogSection.viewAll": "Ver todos los artículos →",

  // FAQ
  "faq.eyebrow": "¿PREGUNTAS?",
  "faq.title": "Preguntas frecuentes",
  "faq.1.q": "¿Cómo reservo una excursión?",
  "faq.1.a": "Completa el formulario de reserva en la página de la excursión o escríbenos por WhatsApp. Confirmamos el día contigo y acordamos los detalles.",
  "faq.2.q": "¿Cómo pago?",
  "faq.2.a": "Transfieres una parte como depósito y pagas el resto el día de la excursión. No necesitas pago en línea.",
  "faq.3.q": "¿La excursión es privada?",
  "faq.3.a": "Sí, nuestras excursiones de un día son privadas: solo tú, tu grupo y tu guía local.",
  "faq.4.q": "¿Qué incluye el precio?",
  "faq.4.a": "Incluye guía local, transporte privado y entradas. No incluye gastos personales ni propinas.",
  "faq.5.q": "¿Puedo cambiar la fecha de mi reserva?",
  "faq.5.a": "Sí, escríbenos por WhatsApp y moveremos tu reserva a otro día si está disponible.",

  // Contact section (home)
  "contactSection.eyebrow": "CONTÁCTANOS",
  "contactSection.title": "Planifiquemos tu día perfecto",
  "contactSection.text": "¿Tienes una pregunta sobre una excursión o un crucero? Escríbenos por WhatsApp y te respondemos para confirmar tu día, paso a paso.",
  "contactSection.hours": "⏰ Todos los días, 9:00–22:00",
  "contactSection.location": "📍 El Cairo, Guiza y Alejandría",
  "contactSection.contactPage": "Página de contacto →",

  // Final CTA
  "finalCta.title": "¿Listo para tu día perfecto?",
  "finalCta.text": "Explora nuestras excursiones, elige tu día en Egipto y confirmamos todo por WhatsApp.",

  // Search overlay
  "search.placeholder": "Busca excursiones e historias…",
  "search.close": "Cerrar búsqueda",
  "search.tour": "Excursión",
  "search.blog": "Blog",
  "search.noResults": "Aún no hay resultados para «{query}».",
  "search.typeMore": "Escribe al menos 2 letras: prueba «Guiza» o «Nilo».",

  // Tours page
  "tours.eyebrow": "NUESTRAS EXCURSIONES",
  "tours.title": "¿Adónde vamos hoy?",
  "tours.subtitle": "Excursiones de un día en El Cairo, Guiza y Alejandría, además de cruceros con cena por el Nilo: guía privado, recogida en el hotel y confirmación por WhatsApp.",
  "tours.pickCity": "Elige una ciudad abajo o usa los filtros para encontrar tu día perfecto.",
  "tours.loadError.title": "No se pudieron cargar las excursiones",
  "tours.loadError.text": "Inténtalo de nuevo más tarde.",
  "tours.imageAlt": "Crucero por el Nilo al atardecer",

  // Tours filter
  "filter.giza.text": "Pirámides y Esfinge",
  "filter.cairo.text": "El Cairo antiguo y la Ciudadela",
  "filter.alexandria.text": "Mar e historia",
  "filter.cruise.text": "Cena en el Nilo",
  "filter.fayoum.text": "Cascadas y naturaleza",
  "filter.tourCount": "{count} excursiones",
  "filter.tourCountOne": "1 excursión",
  "filter.tapToClear": "Toca para quitar",
  "filter.tapToFilter": "Toca para filtrar",
  "filter.destination": "Destino",
  "filter.allDestinations": "Todos los destinos",
  "filter.duration": "Duración",
  "filter.any": "Cualquiera",
  "filter.halfDay": "Medio día",
  "filter.fullDay": "Día completo",
  "filter.maxPrice": "Precio máximo: ${price}",
  "filter.showing": "Mostrando {shown} de {total} excursiones",
  "filter.showingIn": "Mostrando {shown} de {total} excursiones en {city}",
  "filter.privateGuidePickup": "Guía privado • Recogida en el hotel",
  "filter.noMatch": "Ninguna excursión coincide con estos filtros todavía. Prueba con un precio máximo más alto u otra ciudad.",

  // Tour details
  "tour.backToTours": "← Volver a excursiones",
  "tour.notFound": "Excursión no encontrada",
  "tour.lovedByGuests": "★ {rating} — Nuestros huéspedes nos adoran",
  "tour.aboutThisTour": "SOBRE ESTA EXCURSIÓN",
  "tour.included": "Incluido",
  "tour.excluded": "No incluido",
  "tour.whatsappToBook": "Reservar por WhatsApp",
  "tour.guideLanguages": "🌍 Guía disponible en inglés, español, francés, ruso y turco",
  "tour.photo": "Foto {n}",

  // Booking form
  "booking.title": "Reserva esta excursión",
  "booking.yourName": "Tu nombre",
  "booking.whatsappNumber": "Número de WhatsApp",
  "booking.date": "Fecha",
  "booking.guests": "Huéspedes",
  "booking.send": "Enviar solicitud de reserva",
  "booking.error": "No se pudo enviar tu reserva. Inténtalo de nuevo.",
  "booking.success": "¡Gracias, {name}! Recibimos tu solicitud de reserva para {title} el {date} para {guests} huéspedes. Tu código de reserva es {code}: guárdalo para seguir tu viaje en la página Mi reserva. Te contactaremos por WhatsApp para confirmar.",

  // Review form + list
  "review.title": "Deja una reseña",
  "review.namePlaceholder": "Tu nombre, como en tu reserva",
  "review.yourRating": "Tu valoración",
  "review.star": "{n} estrella",
  "review.stars": "{n} estrellas",
  "review.commentPlaceholder": "¿Cómo fue tu día?",
  "review.photoOptional": "Tu foto (opcional)",
  "review.send": "Enviar reseña",
  "review.onlyBooked": "Lo sentimos, solo los clientes que reservaron esta excursión pueden dejar una reseña.",
  "review.uploadError": "No se pudo subir tu foto: {message}",
  "review.sendError": "No se pudo enviar tu reseña: {message}",
  "review.success": "¡Gracias, {name}! Recibimos tu reseña y está esperando aprobación.",
  "review.listTitle": "Reseñas",
  "review.noneYet": "Aún no hay reseñas.",

  // Blog page
  "blog.eyebrow": "HISTORIAS Y CONSEJOS DE VIAJE",
  "blog.title": "Nuestro blog",
  "blog.subtitle": "Historias de viaje, consejos y comida de nuestros días en El Cairo, Guiza, Alejandría y el Nilo.",
  "blog.noArticles": "Aún no hay artículos.",
  "blog.searchPlaceholder": "Busca historias…",
  "blog.all": "Todos",
  "blog.noMatch": "Ningún artículo coincide con tu búsqueda todavía.",
  "blog.featured": "Destacado",
  "blog.latestStory": "ÚLTIMA HISTORIA",
  "blog.readStory": "Leer la historia →",
  "blog.backToBlog": "← Volver al blog",
  "blog.readyTitle": "¿Listo para vivir esta historia?",
  "blog.readyText": "Reserva la excursión detrás de este artículo, con guía local y confirmación por WhatsApp.",
  "blog.bookThisTour": "Reservar esta excursión →",
  "blog.sidebarText": "Excursiones privadas de un día y cruceros con cena por el Nilo con un guía local.",
  "blog.moreStories": "Más historias",

  // About page
  "about.eyebrow": "SOBRE NILE LIFE TRIP",
  "about.title": "Egipto, como lo viven los locales",
  "about.intro": "Nile Life Trip nació con una idea sencilla: un día en Egipto debería sentirse como una historia, no como una lista. Te llevamos a las Pirámides de Guiza, las calles del Cairo antiguo, el mar de Alejandría y un crucero con cena por el Nilo, con un guía local que ama este país tanto como tú lo amarás.",
  "about.contactUs": "Contáctanos",
  "about.howItWorks": "CÓMO FUNCIONA",
  "about.fourSteps": "Tu día, en cuatro pasos",
  "about.step1.title": "Escríbenos por WhatsApp",
  "about.step1.text": "Cuéntanos tu fecha, el tamaño de tu grupo y el día que sueñas. Respondemos todos los días, de 9:00 a 22:00, hora de El Cairo.",
  "about.step2.title": "Acordamos todo por adelantado",
  "about.step2.text": "Precio claro, guía privado y recogida en tu hotel en El Cairo o Guiza. Pagas solo un depósito para confirmar y el resto el mismo día.",
  "about.step3.title": "Tu guía te espera",
  "about.step3.text": "Un guía local, nacido aquí, te espera en tu hotel: sin autobuses llenos, sin prisas, tu día a tu ritmo.",
  "about.step4.title": "Vive el día perfecto",
  "about.step4.text": "Pirámides, El Cairo antiguo, Alejandría o un crucero con cena por el Nilo, con apoyo por WhatsApp desde el primer mensaje hasta la última parada.",
  "about.photo.nile": "El Nilo",
  "about.photo.cairoDays": "Días en El Cairo",

  // Contact page + form
  "contact.eyebrow": "CONTÁCTANOS",
  "contact.title": "Planifiquemos tu día perfecto",
  "contact.subtitle": "¿Tienes una pregunta sobre una excursión o un crucero? Escríbenos por WhatsApp y te respondemos para confirmar tu día, paso a paso.",
  "contact.whatsappTitle": "💬 WhatsApp: la forma más rápida",
  "contact.whatsappText": "Chatea con nosotros, cuéntanos tu fecha y el tamaño de tu grupo, y confirmamos tu excursión.",
  "contact.whereTitle": "📍 Dónde operamos",
  "contact.whereText": "Excursiones de un día en El Cairo, Guiza y Alejandría, además de cruceros con cena por el Nilo en El Cairo. Recogida en tu hotel en El Cairo o Guiza.",
  "contact.whenTitle": "⏰ Cuándo respondemos",
  "contact.whenText": "Todos los días, de 9:00 a 22:00 (hora de El Cairo). Normalmente respondemos en menos de una hora por WhatsApp.",
  "contact.browseTours": "Ver excursiones →",
  "contactForm.title": "Envíanos un mensaje",
  "contactForm.name": "Tu nombre",
  "contactForm.whatsapp": "Número de WhatsApp",
  "contactForm.message": "Tu mensaje: fecha, tamaño del grupo, preguntas...",
  "contactForm.send": "Enviar mensaje",
  "contactForm.replyNote": "Respondemos por WhatsApp y correo electrónico.",
  "contactForm.error": "No se pudo enviar tu mensaje. Prueba por WhatsApp.",
  "contactForm.success": "¡Gracias, {name}! Recibimos tu mensaje. Te responderemos pronto.",
  "contactForm.tour.giza": "Excursión a las Pirámides de Guiza",
  "contactForm.tour.cairo": "Excursión al Cairo antiguo",
  "contactForm.tour.alexandria": "Excursión de un día a Alejandría",
  "contactForm.tour.cruise": "Crucero con cena por el Nilo",
  "contactForm.tour.other": "Otra cosa",

  // Gallery page
  "galleryPage.title": "Egipto a través de los ojos de nuestros huéspedes",
  "galleryPage.subtitle": "Momentos reales de Guiza, El Cairo, Alejandría y el Nilo. Toca un lugar para ver sus fotos.",
  "galleryPage.imageAlt": "Puerto de Alejandría",

  // My Booking page
  "myBooking.eyebrow": "MI RESERVA",
  "myBooking.title": "Tu viaje, paso a paso",
  "myBooking.subtitle": "Introduce tu código de reserva O tu número de WhatsApp (con uno basta) para ver los detalles de tu viaje, tu depósito y lo que queda por pagar.",
  "myBooking.code": "Código de reserva",
  "myBooking.or": "— O —",
  "myBooking.whatsapp": "Número de WhatsApp",
  "myBooking.searching": "Buscando…",
  "myBooking.show": "Mostrar mi reserva",
  "myBooking.enterOne": "Introduce tu código de reserva o tu número de WhatsApp: con uno basta.",
  "myBooking.notFound": "No encontramos una reserva con este código o número de teléfono. Revísalo e inténtalo de nuevo, o escríbenos por WhatsApp.",
  "myBooking.guests": "{count} huéspedes",
  "myBooking.codeLabel": "Código",
  "myBooking.total": "Total",
  "myBooking.depositPaid": "Depósito pagado",
  "myBooking.leftToPay": "Queda por pagar",
  "myBooking.carComing": "🚗 Tu coche ya salió y viene a recogerte. Por favor, estate listo en el punto de recogida de tu hotel.",
  "myBooking.status.pending": "⏳ Esperando confirmación",
  "myBooking.status.confirmed": "✅ Confirmada",
  "myBooking.status.car_on_way": "🚗 Tu coche está en camino",
  "myBooking.status.completed": "🎉 Viaje completado",
  "myBooking.status.cancelled": "❌ Cancelada",

  // 404
  "notFound.title": "Página no encontrada",
  "notFound.text": "Lo sentimos, esta página no existe.",
  "notFound.backHome": "Volver al inicio",
  // Metadata (SEO titles/descriptions)
  "meta.home.title": "Nile Life Trip | Excursiones de un día, medio día y cruceros con cena por el Nilo",
  "meta.home.description": "Excursiones privadas de un día y medio día en El Cairo, Guiza, Alejandría y Fayún, además de cruceros con cena por el Nilo. Guía local, recogida en el hotel y confirmación por WhatsApp.",
  "meta.tours.title": "Excursiones de un día, medio día y cruceros por el Nilo",
  "meta.tours.description": "Explora excursiones privadas de un día y medio día en El Cairo, Guiza, Alejandría y Fayún, además de cruceros con cena por el Nilo. Recogida en el hotel y confirmación por WhatsApp.",
  "meta.blog.title": "Blog | Nile Life Trip",
  "meta.blog.description": "Historias de viaje de Egipto: Guiza, El Cairo, Alejandría y el Nilo.",
  "meta.about.title": "Sobre nosotros",
  "meta.about.description": "Nile Life Trip se especializa en excursiones privadas de un día, medio día y cruceros con cena por el Nilo en El Cairo, Guiza, Alejandría y Fayún.",
  "meta.contact.title": "Contáctanos",
  "meta.contact.description": "Escríbenos por WhatsApp para planificar tu excursión privada de un día en El Cairo, Guiza, Alejandría o Fayún, o tu crucero con cena por el Nilo.",
  "meta.gallery.title": "Galería | Nile Life Trip",
  "meta.gallery.description": "Fotos de nuestras excursiones en Guiza, El Cairo, Alejandría y cruceros con cena por el Nilo.",
  "meta.tourNotFound.title": "Excursión no encontrada | Nile Life Trip",
  "meta.tourNotFound.description": "Esta excursión no existe.",
  "common.readTime": "{n} min de lectura",
};

const fr: Dictionary = {
  // Header / navigation
  "nav.home": "Accueil",
  "nav.tours": "Excursions",
  "nav.gallery": "Galerie",
  "nav.blog": "Blog",
  "nav.contact": "Contact",
  "nav.about": "À propos",
  "nav.myBooking": "🎫 Ma réservation",
  "nav.search": "Rechercher",
  "nav.menu": "Menu",
  "nav.language": "Langue",
  "header.hours": "⏰ Tous les jours, 9 h – 22 h",

  // Footer
  "footer.tagline": "Découvrez l’Égypte en une journée parfaite : excursions privées d’une journée au Caire, à Guizeh et à Alexandrie, plus des croisières-dîner sur le Nil.",
  "footer.chatWhatsApp": "💬 Discuter sur WhatsApp",
  "footer.payment": "💳 Nous acceptons Visa, Mastercard et les espèces à l’arrivée",
  "footer.explore": "Explorer",
  "footer.allTours": "Toutes les excursions",
  "footer.aboutUs": "À propos de nous",
  "footer.contactUs": "Contactez-nous",
  "footer.popularTours": "Excursions populaires",
  "footer.popular.giza": "Guizeh, Saqqarah et Memphis",
  "footer.popular.alexandria": "Excursion d’une journée à Alexandrie",
  "footer.popular.cruise": "Croisière-dîner sur le Nil",
  "footer.contact": "Contact",
  "footer.location": "📍 Le Caire, Guizeh et Alexandrie",
  "footer.hours": "⏰ Tous les jours, 9 h – 22 h",
  "footer.rights": "© 2026 Nile Life Trip — Découvrez l’Égypte en une journée parfaite. Tous droits réservés.",
  "footer.nileSunset": "Coucher de soleil sur le Nil",

  // Shared
  "common.browseTours": "Voir les excursions",
  "common.chatWhatsApp": "Discuter sur WhatsApp",
  "common.details": "Détails →",
  "common.from": "À partir de",
  "common.perPerson": "/ personne",
  "common.topRated": "Bien notée",
  "common.tagline": "Découvrez l’Égypte en une journée parfaite",
  "common.close": "Fermer",

  // Hero
  "hero.eyebrow": "Le Caire • Guizeh • Alexandrie • Croisières sur le Nil",
  "hero.lovedByGuests": "★ 5,0 — Nos voyageurs nous adorent",
  "hero.guestRating": "Note des voyageurs",
  "hero.dayToursCruises": "Excursions et croisières",
  "hero.happyGuests": "Voyageurs heureux",
  "hero.guideLanguages": "Langues de guide",
  "hero.slide": "Diapositive {n}",
  "hero.previousSlide": "Diapositive précédente",
  "hero.nextSlide": "Diapositive suivante",
  "hero.fallback1.title": "Découvrez l’Égypte en une journée parfaite",
  "hero.fallback1.subtitle": "Excursions privées d’une journée et croisières-dîner sur le Nil, avec guide local et confirmation sur WhatsApp.",
  "hero.fallback2.title": "Excursion aux Pyramides de Guizeh",
  "hero.fallback2.subtitle": "Pyramides, Sphinx et temple de la Vallée avec un guide local.",
  "hero.fallback3.title": "Croisière-dîner sur le Nil",
  "hero.fallback3.subtitle": "Dîner et spectacle sur le Nil, le soir.",
  "hero.fallback4.title": "Excursion d’une journée à Alexandrie",
  "hero.fallback4.subtitle": "Citadelle de Qaïtbaï et la Corniche, au bord de la mer.",

  // Choose your day
  "choose.eyebrow": "CHOISISSEZ VOTRE JOURNÉE",
  "choose.title": "Choisissez la journée que vous n’oublierez jamais",
  "choose.subtitle": "Quatre façons de découvrir l’Égypte en une journée parfaite : touchez une photo et commencez votre voyage.",
  "choose.explore": "Explorer →",
  "choose.giza.title": "Journée à Guizeh",
  "choose.giza.text": "Pyramides, Sphinx et temple de la Vallée",
  "choose.cairo.title": "Journée au Caire",
  "choose.cairo.text": "Le Vieux Caire, la Citadelle et Khan el-Khalili",
  "choose.alexandria.title": "Journée à Alexandrie",
  "choose.alexandria.text": "Citadelle de Qaïtbaï et la Corniche, au bord de la mer",
  "choose.cruise.title": "Croisière sur le Nil",
  "choose.cruise.text": "Dîner et spectacle sur le Nil, le soir",

  // Popular tours
  "popular.eyebrow": "EXCURSIONS POPULAIRES",
  "popular.title": "Nos voyageurs adorent ces journées",
  "popular.subtitle": "Excursions privées d’une journée et croisières sur le Nil, avec guide local et confirmation sur WhatsApp.",
  "popular.imageAlt": "Pyramides de Guizeh",

  // Gallery
  "gallery.eyebrow": "GALERIE",
  "gallery.title": "L’Égypte à travers les yeux de nos voyageurs",
  "gallery.subtitle": "Touchez un lieu pour voir toutes ses photos.",
  "gallery.photosComingSoon": "Photos bientôt disponibles",
  "gallery.photoCount": "{count} photos",
  "gallery.photoCountOne": "1 photo",
  "gallery.allPhotos": "Toutes les photos",
  "gallery.placePhotos": "Photos de {place}",
  "gallery.backToAll": "← Retour à tous les lieux",
  "gallery.noPhotos": "Pas encore de photos pour ce lieu.",
  "gallery.showMore": "Afficher plus de photos (encore {count})",
  "gallery.photoAlt": "Photo de la galerie",

  // Why us
  "why.eyebrow": "POURQUOI NILE LIFE TRIP ?",
  "why.title": "Voyagez avec des gens qui aiment l’Égypte",
  "why.guide.title": "Guide local, dans votre langue",
  "why.guide.text": "Explorez avec un guide local en anglais, espagnol, français, russe ou turc.",
  "why.whatsapp.title": "Confirmation sur WhatsApp",
  "why.whatsapp.text": "Nous confirmons votre réservation sur WhatsApp, étape par étape.",
  "why.deposit.title": "Payez seulement un acompte",
  "why.deposit.text": "Vous payez une partie en acompte, et le reste le jour de l’excursion.",

  // Booking steps
  "steps.eyebrow": "COMMENT RÉSERVER",
  "steps.title": "Réservez en 3 étapes faciles",
  "steps.1.title": "Envoyez votre demande",
  "steps.1.text": "Remplissez le formulaire de réservation sur la page de l’excursion.",
  "steps.2.title": "Nous confirmons sur WhatsApp",
  "steps.2.text": "Nous vous répondons sur WhatsApp et convenons de la journée avec vous.",
  "steps.3.title": "Payez un acompte",
  "steps.3.text": "Vous versez une partie en acompte, et payez le reste le jour de l’excursion.",

  // Reviews (home)
  "reviews.eyebrow": "CE QUE DISENT NOS VOYAGEURS",
  "reviews.title": "Nos voyageurs nous adorent",
  "reviews.fromRealGuests": "★ 5,0 — de vrais voyageurs ayant réservé",
  "reviews.noneYet": "Pas encore d’avis : soyez le premier à partager votre journée.",
  "reviews.imageAlt": "Croisière-dîner sur le Nil",

  // About section (home)
  "aboutSection.eyebrow": "À PROPOS DE NOUS",
  "aboutSection.title": "Nous vous aidons à découvrir l’Égypte en une journée parfaite",
  "aboutSection.text": "Une journée en Égypte devrait ressembler à une histoire, pas à une liste. Nous vous emmenons aux Pyramides de Guizeh, dans les rues du Vieux Caire, au bord de la mer à Alexandrie et en croisière-dîner sur le Nil, avec un guide local qui aime ce pays autant que vous l’aimerez.",
  "aboutSection.point1": "✓ Des guides locaux qui connaissent chaque histoire",
  "aboutSection.point2": "✓ Des journées privées, sans bus bondés",
  "aboutSection.point3": "✓ Payez seulement un acompte, le reste le jour même",
  "aboutSection.more": "En savoir plus →",

  // Blog section (home)
  "blogSection.eyebrow": "DE NOTRE BLOG",
  "blogSection.title": "Histoires d’Égypte",
  "blogSection.viewAll": "Voir tous les articles →",

  // FAQ
  "faq.eyebrow": "DES QUESTIONS ?",
  "faq.title": "Questions fréquentes",
  "faq.1.q": "Comment réserver une excursion ?",
  "faq.1.a": "Remplissez le formulaire de réservation sur la page de l’excursion, ou écrivez-nous sur WhatsApp. Nous confirmons la journée avec vous et convenons des détails.",
  "faq.2.q": "Comment payer ?",
  "faq.2.a": "Vous versez une partie en acompte, et payez le reste le jour de l’excursion. Aucun paiement en ligne n’est nécessaire.",
  "faq.3.q": "L’excursion est-elle privée ?",
  "faq.3.a": "Oui, nos excursions d’une journée sont privées : seulement vous, votre groupe et votre guide local.",
  "faq.4.q": "Qu’est-ce qui est inclus dans le prix ?",
  "faq.4.a": "Un guide local, le transport privé et les billets d’entrée sont inclus. Les dépenses personnelles et les pourboires ne le sont pas.",
  "faq.5.q": "Puis-je changer la date de ma réservation ?",
  "faq.5.a": "Oui, écrivez-nous sur WhatsApp et nous déplacerons votre réservation à un autre jour s’il est disponible.",

  // Contact section (home)
  "contactSection.eyebrow": "CONTACTEZ-NOUS",
  "contactSection.title": "Planifions votre journée parfaite",
  "contactSection.text": "Une question sur une excursion ou une croisière ? Écrivez-nous sur WhatsApp et nous vous répondons pour confirmer votre journée, étape par étape.",
  "contactSection.hours": "⏰ Tous les jours, 9 h – 22 h",
  "contactSection.location": "📍 Le Caire, Guizeh et Alexandrie",
  "contactSection.contactPage": "Page de contact →",

  // Final CTA
  "finalCta.title": "Prêt pour votre journée parfaite ?",
  "finalCta.text": "Parcourez nos excursions, choisissez votre journée en Égypte, et nous confirmons tout sur WhatsApp.",

  // Search overlay
  "search.placeholder": "Rechercher des excursions et des histoires…",
  "search.close": "Fermer la recherche",
  "search.tour": "Excursion",
  "search.blog": "Blog",
  "search.noResults": "Aucun résultat pour « {query} » pour le moment.",
  "search.typeMore": "Tapez au moins 2 lettres : essayez « Guizeh » ou « Nil ».",

  // Tours page
  "tours.eyebrow": "NOS EXCURSIONS",
  "tours.title": "Où allons-nous aujourd’hui ?",
  "tours.subtitle": "Excursions d’une journée au Caire, à Guizeh et à Alexandrie, plus des croisières-dîner sur le Nil : guide privé, prise en charge à l’hôtel et confirmation sur WhatsApp.",
  "tours.pickCity": "Choisissez une ville ci-dessous, ou utilisez les filtres pour trouver votre journée parfaite.",
  "tours.loadError.title": "Impossible de charger les excursions",
  "tours.loadError.text": "Veuillez réessayer plus tard.",
  "tours.imageAlt": "Croisière sur le Nil au coucher du soleil",

  // Tours filter
  "filter.giza.text": "Pyramides et Sphinx",
  "filter.cairo.text": "Vieux Caire et Citadelle",
  "filter.alexandria.text": "Mer et histoire",
  "filter.cruise.text": "Dîner sur le Nil",
  "filter.fayoum.text": "Cascades et nature",
  "filter.tourCount": "{count} excursions",
  "filter.tourCountOne": "1 excursion",
  "filter.tapToClear": "Touchez pour effacer",
  "filter.tapToFilter": "Touchez pour filtrer",
  "filter.destination": "Destination",
  "filter.allDestinations": "Toutes les destinations",
  "filter.duration": "Durée",
  "filter.any": "Toutes",
  "filter.halfDay": "Demi-journée",
  "filter.fullDay": "Journée complète",
  "filter.maxPrice": "Prix maximum : {price} $",
  "filter.showing": "Affichage de {shown} excursions sur {total}",
  "filter.showingIn": "Affichage de {shown} excursions sur {total} à {city}",
  "filter.privateGuidePickup": "Guide privé • Prise en charge à l’hôtel",
  "filter.noMatch": "Aucune excursion ne correspond à ces filtres pour le moment. Essayez un prix maximum plus élevé ou une autre ville.",

  // Tour details
  "tour.backToTours": "← Retour aux excursions",
  "tour.notFound": "Excursion introuvable",
  "tour.lovedByGuests": "★ {rating} — Nos voyageurs nous adorent",
  "tour.aboutThisTour": "À PROPOS DE CETTE EXCURSION",
  "tour.included": "Inclus",
  "tour.excluded": "Non inclus",
  "tour.whatsappToBook": "Réserver sur WhatsApp",
  "tour.guideLanguages": "🌍 Guide disponible en anglais, espagnol, français, russe et turc",
  "tour.photo": "Photo {n}",

  // Booking form
  "booking.title": "Réserver cette excursion",
  "booking.yourName": "Votre nom",
  "booking.whatsappNumber": "Numéro WhatsApp",
  "booking.date": "Date",
  "booking.guests": "Voyageurs",
  "booking.send": "Envoyer la demande de réservation",
  "booking.error": "Impossible d’envoyer votre réservation. Veuillez réessayer.",
  "booking.success": "Merci {name} ! Votre demande de réservation pour {title} le {date} pour {guests} voyageurs a bien été reçue. Votre code de réservation est {code} : gardez-le pour suivre votre voyage sur la page Ma réservation. Nous vous contacterons sur WhatsApp pour confirmer.",

  // Review form + list
  "review.title": "Laisser un avis",
  "review.namePlaceholder": "Votre nom, comme sur votre réservation",
  "review.yourRating": "Votre note",
  "review.star": "{n} étoile",
  "review.stars": "{n} étoiles",
  "review.commentPlaceholder": "Comment s’est passée votre journée ?",
  "review.photoOptional": "Votre photo (optionnel)",
  "review.send": "Envoyer l’avis",
  "review.onlyBooked": "Désolé, seuls les clients ayant réservé cette excursion peuvent laisser un avis.",
  "review.uploadError": "Impossible de téléverser votre photo : {message}",
  "review.sendError": "Impossible d’envoyer votre avis : {message}",
  "review.success": "Merci {name} ! Votre avis a bien été reçu et attend d’être approuvé.",
  "review.listTitle": "Avis",
  "review.noneYet": "Pas encore d’avis.",

  // Blog page
  "blog.eyebrow": "HISTOIRES ET CONSEILS DE VOYAGE",
  "blog.title": "Notre blog",
  "blog.subtitle": "Histoires de voyage, conseils et gastronomie de nos journées au Caire, à Guizeh, à Alexandrie et sur le Nil.",
  "blog.noArticles": "Pas encore d’articles.",
  "blog.searchPlaceholder": "Rechercher des histoires…",
  "blog.all": "Tous",
  "blog.noMatch": "Aucun article ne correspond à votre recherche pour le moment.",
  "blog.featured": "À la une",
  "blog.latestStory": "DERNIÈRE HISTOIRE",
  "blog.readStory": "Lire l’histoire →",
  "blog.backToBlog": "← Retour au blog",
  "blog.readyTitle": "Prêt à vivre cette histoire ?",
  "blog.readyText": "Réservez l’excursion derrière cet article, avec un guide local et une confirmation sur WhatsApp.",
  "blog.bookThisTour": "Réserver cette excursion →",
  "blog.sidebarText": "Excursions privées d’une journée et croisières-dîner sur le Nil avec un guide local.",
  "blog.moreStories": "Plus d’histoires",

  // About page
  "about.eyebrow": "À PROPOS DE NILE LIFE TRIP",
  "about.title": "L’Égypte, comme la vivent les habitants",
  "about.intro": "Nile Life Trip est né d’une idée simple : une journée en Égypte devrait ressembler à une histoire, pas à une liste. Nous vous emmenons aux Pyramides de Guizeh, dans les rues du Vieux Caire, au bord de la mer à Alexandrie et en croisière-dîner sur le Nil, avec un guide local qui aime ce pays autant que vous l’aimerez.",
  "about.contactUs": "Contactez-nous",
  "about.howItWorks": "COMMENT ÇA MARCHE",
  "about.fourSteps": "Votre journée, en quatre étapes",
  "about.step1.title": "Écrivez-nous sur WhatsApp",
  "about.step1.text": "Dites-nous votre date, la taille de votre groupe et la journée dont vous rêvez. Nous répondons tous les jours, de 9 h à 22 h, heure du Caire.",
  "about.step2.title": "Tout convenir à l’avance",
  "about.step2.text": "Prix clair, guide privé et prise en charge à votre hôtel au Caire ou à Guizeh. Vous payez seulement un acompte pour confirmer, et le reste le jour même.",
  "about.step3.title": "Votre guide vous accueille",
  "about.step3.text": "Un guide local, né ici, vous accueille à votre hôtel : pas de bus bondés, pas de précipitation, votre journée à votre rythme.",
  "about.step4.title": "Vivez la journée parfaite",
  "about.step4.text": "Pyramides, Vieux Caire, Alexandrie ou croisière-dîner sur le Nil, avec une assistance WhatsApp du premier message à la dernière étape.",
  "about.photo.nile": "Le Nil",
  "about.photo.cairoDays": "Journées au Caire",

  // Contact page + form
  "contact.eyebrow": "CONTACTEZ-NOUS",
  "contact.title": "Planifions votre journée parfaite",
  "contact.subtitle": "Une question sur une excursion ou une croisière ? Écrivez-nous sur WhatsApp et nous vous répondons pour confirmer votre journée, étape par étape.",
  "contact.whatsappTitle": "💬 WhatsApp : le moyen le plus rapide",
  "contact.whatsappText": "Discutez avec nous, dites-nous votre date et la taille de votre groupe, et nous confirmons votre excursion.",
  "contact.whereTitle": "📍 Où nous opérons",
  "contact.whereText": "Excursions d’une journée au Caire, à Guizeh et à Alexandrie, plus des croisières-dîner sur le Nil au Caire. Prise en charge à votre hôtel au Caire ou à Guizeh.",
  "contact.whenTitle": "⏰ Quand nous répondons",
  "contact.whenText": "Tous les jours, de 9 h à 22 h (heure du Caire). Nous répondons généralement en moins d’une heure sur WhatsApp.",
  "contact.browseTours": "Voir les excursions →",
  "contactForm.title": "Envoyez-nous un message",
  "contactForm.name": "Votre nom",
  "contactForm.whatsapp": "Numéro WhatsApp",
  "contactForm.message": "Votre message : date, taille du groupe, questions...",
  "contactForm.send": "Envoyer le message",
  "contactForm.replyNote": "Nous répondons sur WhatsApp et par e-mail.",
  "contactForm.error": "Impossible d’envoyer votre message. Essayez plutôt WhatsApp.",
  "contactForm.success": "Merci {name} ! Votre message a bien été reçu. Nous vous répondrons bientôt.",
  "contactForm.tour.giza": "Excursion aux Pyramides de Guizeh",
  "contactForm.tour.cairo": "Excursion dans le Vieux Caire",
  "contactForm.tour.alexandria": "Excursion d’une journée à Alexandrie",
  "contactForm.tour.cruise": "Croisière-dîner sur le Nil",
  "contactForm.tour.other": "Autre chose",

  // Gallery page
  "galleryPage.title": "L’Égypte à travers les yeux de nos voyageurs",
  "galleryPage.subtitle": "Des moments authentiques de Guizeh, du Caire, d’Alexandrie et du Nil. Touchez un lieu pour voir ses photos.",
  "galleryPage.imageAlt": "Port d’Alexandrie",

  // My Booking page
  "myBooking.eyebrow": "MA RÉSERVATION",
  "myBooking.title": "Votre voyage, étape par étape",
  "myBooking.subtitle": "Entrez votre code de réservation OU votre numéro WhatsApp — un seul suffit — pour voir les détails de votre voyage, votre acompte et ce qu’il reste à payer.",
  "myBooking.code": "Code de réservation",
  "myBooking.or": "— OU —",
  "myBooking.whatsapp": "Numéro WhatsApp",
  "myBooking.searching": "Recherche…",
  "myBooking.show": "Afficher ma réservation",
  "myBooking.enterOne": "Entrez votre code de réservation ou votre numéro WhatsApp : un seul suffit.",
  "myBooking.notFound": "Nous n’avons pas trouvé de réservation avec ce code ou ce numéro de téléphone. Vérifiez et réessayez, ou écrivez-nous sur WhatsApp.",
  "myBooking.guests": "{count} voyageurs",
  "myBooking.codeLabel": "Code",
  "myBooking.total": "Total",
  "myBooking.depositPaid": "Acompte payé",
  "myBooking.leftToPay": "Reste à payer",
  "myBooking.carComing": "🚗 Votre voiture est partie et vient vous chercher. Veuillez être prêt au point de prise en charge de votre hôtel.",
  "myBooking.status.pending": "⏳ En attente de confirmation",
  "myBooking.status.confirmed": "✅ Confirmée",
  "myBooking.status.car_on_way": "🚗 Votre voiture est en route",
  "myBooking.status.completed": "🎉 Voyage terminé",
  "myBooking.status.cancelled": "❌ Annulée",

  // 404
  "notFound.title": "Page introuvable",
  "notFound.text": "Désolé, cette page n’existe pas.",
  "notFound.backHome": "Retour à l’accueil",
  // Metadata (SEO titles/descriptions)
  "meta.home.title": "Nile Life Trip | Excursions d’une journée, demi-journée et croisières-dîner sur le Nil",
  "meta.home.description": "Excursions privées d’une journée et demi-journée au Caire, à Guizeh, à Alexandrie et au Fayoum, plus des croisières-dîner sur le Nil. Guide local, prise en charge à l’hôtel et confirmation sur WhatsApp.",
  "meta.tours.title": "Excursions d’une journée, demi-journée et croisières sur le Nil",
  "meta.tours.description": "Parcourez nos excursions privées d’une journée et demi-journée au Caire, à Guizeh, à Alexandrie et au Fayoum, plus des croisières-dîner sur le Nil. Prise en charge à l’hôtel et confirmation sur WhatsApp.",
  "meta.blog.title": "Blog | Nile Life Trip",
  "meta.blog.description": "Histoires de voyage d’Égypte : Guizeh, Le Caire, Alexandrie et le Nil.",
  "meta.about.title": "À propos de nous",
  "meta.about.description": "Nile Life Trip est spécialisé dans les excursions privées d’une journée, demi-journée et les croisières-dîner sur le Nil au Caire, à Guizeh, à Alexandrie et au Fayoum.",
  "meta.contact.title": "Contactez-nous",
  "meta.contact.description": "Écrivez à Nile Life Trip sur WhatsApp pour planifier votre excursion privée d’une journée au Caire, à Guizeh, à Alexandrie ou au Fayoum, ou votre croisière-dîner sur le Nil.",
  "meta.gallery.title": "Galerie | Nile Life Trip",
  "meta.gallery.description": "Photos de nos excursions à Guizeh, au Caire, à Alexandrie et de nos croisières-dîner sur le Nil.",
  "meta.tourNotFound.title": "Excursion introuvable | Nile Life Trip",
  "meta.tourNotFound.description": "Cette excursion n’existe pas.",
  "common.readTime": "{n} min de lecture",
};

const ru: Dictionary = {
  // Header / navigation
  "nav.home": "Главная",
  "nav.tours": "Экскурсии",
  "nav.gallery": "Галерея",
  "nav.blog": "Блог",
  "nav.contact": "Контакты",
  "nav.about": "О нас",
  "nav.myBooking": "🎫 Моё бронирование",
  "nav.search": "Поиск",
  "nav.menu": "Меню",
  "nav.language": "Язык",
  "header.hours": "⏰ Ежедневно с 9:00 до 22:00",

  // Footer
  "footer.tagline": "Египет за один идеальный день — частные экскурсии на целый день в Каире, Гизе и Александрии, а также ужин-круизы по Нилу.",
  "footer.chatWhatsApp": "💬 Написать в WhatsApp",
  "footer.payment": "💳 Принимаем Visa, Mastercard и наличные по прибытии",
  "footer.explore": "Навигация",
  "footer.allTours": "Все экскурсии",
  "footer.aboutUs": "О нас",
  "footer.contactUs": "Связаться с нами",
  "footer.popularTours": "Популярные экскурсии",
  "footer.popular.giza": "Гиза, Саккара и Мемфис",
  "footer.popular.alexandria": "Экскурсия в Александрию на день",
  "footer.popular.cruise": "Ужин-круиз по Нилу",
  "footer.contact": "Контакты",
  "footer.location": "📍 Каир, Гиза и Александрия",
  "footer.hours": "⏰ Ежедневно с 9:00 до 22:00",
  "footer.rights": "© 2026 Nile Life Trip — Египет за один идеальный день. Все права защищены.",
  "footer.nileSunset": "Закат на Ниле",

  // Shared
  "common.browseTours": "Смотреть экскурсии",
  "common.chatWhatsApp": "Написать в WhatsApp",
  "common.details": "Подробнее →",
  "common.from": "от",
  "common.perPerson": "/ с человека",
  "common.topRated": "Топ-рейтинг",
  "common.tagline": "Египет за один идеальный день",
  "common.close": "Закрыть",

  // Hero
  "hero.eyebrow": "Каир • Гиза • Александрия • Круизы по Нилу",
  "hero.lovedByGuests": "★ 5.0 — Наши гости нас любят",
  "hero.guestRating": "Рейтинг гостей",
  "hero.dayToursCruises": "Экскурсии и круизы",
  "hero.happyGuests": "Счастливых гостей",
  "hero.guideLanguages": "Языков гидов",
  "hero.slide": "Слайд {n}",
  "hero.previousSlide": "Предыдущий слайд",
  "hero.nextSlide": "Следующий слайд",
  "hero.fallback1.title": "Египет за один идеальный день",
  "hero.fallback1.subtitle": "Частные экскурсии на целый день и ужин-круизы по Нилу с местным гидом и подтверждением в WhatsApp.",
  "hero.fallback2.title": "Экскурсия к пирамидам Гизы на день",
  "hero.fallback2.subtitle": "Пирамиды, Сфинкс и храм в долине с местным гидом.",
  "hero.fallback3.title": "Ужин-круиз по Нилу",
  "hero.fallback3.subtitle": "Ужин и шоу на Ниле вечером.",
  "hero.fallback4.title": "Экскурсия в Александрию на день",
  "hero.fallback4.subtitle": "Крепость Кайт-Бей и набережная Корниш у моря.",

  // Choose your day
  "choose.eyebrow": "ВЫБЕРИТЕ СВОЙ ДЕНЬ",
  "choose.title": "Выберите день, который никогда не забудете",
  "choose.subtitle": "Четыре способа увидеть Египет за один идеальный день — нажмите на фото и начните своё путешествие.",
  "choose.explore": "Смотреть →",
  "choose.giza.title": "День в Гизе",
  "choose.giza.text": "Пирамиды, Сфинкс и храм в долине",
  "choose.cairo.title": "День в Каире",
  "choose.cairo.text": "Старый Каир, Цитадель и Хан эль-Халили",
  "choose.alexandria.title": "День в Александрии",
  "choose.alexandria.text": "Крепость Кайт-Бей и набережная Корниш у моря",
  "choose.cruise.title": "Круиз по Нилу",
  "choose.cruise.text": "Ужин и шоу на Ниле вечером",

  // Popular tours
  "popular.eyebrow": "ПОПУЛЯРНЫЕ ЭКСКУРСИИ",
  "popular.title": "Наши гости любят эти дни",
  "popular.subtitle": "Частные экскурсии на целый день и круизы по Нилу с местным гидом и подтверждением в WhatsApp.",
  "popular.imageAlt": "Пирамиды Гизы",

  // Gallery
  "gallery.eyebrow": "ГАЛЕРЕЯ",
  "gallery.title": "Египет глазами наших гостей",
  "gallery.subtitle": "Нажмите на место, чтобы увидеть все его фото.",
  "gallery.photosComingSoon": "Фото скоро появятся",
  "gallery.photoCount": "{count} фото",
  "gallery.photoCountOne": "1 фото",
  "gallery.allPhotos": "Все фото",
  "gallery.placePhotos": "Фото: {place}",
  "gallery.backToAll": "← Назад ко всем местам",
  "gallery.noPhotos": "Фото этого места пока нет.",
  "gallery.showMore": "Показать ещё фото (осталось {count})",
  "gallery.photoAlt": "Фото из галереи",

  // Why us
  "why.eyebrow": "ПОЧЕМУ NILE LIFE TRIP?",
  "why.title": "Путешествуйте с людьми, которые любят Египет",
  "why.guide.title": "Местный гид на вашем языке",
  "why.guide.text": "Исследуйте Египет с местным гидом на английском, испанском, французском, русском или турецком языке.",
  "why.whatsapp.title": "Подтверждение в WhatsApp",
  "why.whatsapp.text": "Мы подтверждаем ваше бронирование в WhatsApp, шаг за шагом.",
  "why.deposit.title": "Только депозит",
  "why.deposit.text": "Вы вносите часть суммы в качестве депозита, а остальное — в день экскурсии.",

  // Booking steps
  "steps.eyebrow": "КАК ПРОИСХОДИТ БРОНИРОВАНИЕ",
  "steps.title": "Бронирование в 3 простых шага",
  "steps.1.title": "Отправьте заявку",
  "steps.1.text": "Заполните форму бронирования на странице экскурсии.",
  "steps.2.title": "Мы подтверждаем в WhatsApp",
  "steps.2.text": "Мы отвечаем в WhatsApp и согласовываем с вами день.",
  "steps.3.title": "Внесите депозит",
  "steps.3.text": "Вы переводите часть суммы в качестве депозита, а остальное платите в день экскурсии.",

  // Reviews (home)
  "reviews.eyebrow": "ЧТО ГОВОРЯТ НАШИ ГОСТИ",
  "reviews.title": "Наши гости нас любят",
  "reviews.fromRealGuests": "★ 5.0 — от настоящих гостей, которые бронировали у нас",
  "reviews.noneYet": "Отзывов пока нет — поделитесь своим днём первым.",
  "reviews.imageAlt": "Ужин-круиз по Нилу",

  // About section (home)
  "aboutSection.eyebrow": "О НАС",
  "aboutSection.title": "Мы помогаем увидеть Египет за один идеальный день",
  "aboutSection.text": "Один день в Египте должен ощущаться как история, а не как список дел. Мы отвезём вас к пирамидам Гизы, на улицы Старого Каира, к морю Александрии и на ужин-круиз по Нилу — с местным гидом, который любит эту страну так же сильно, как полюбите её вы.",
  "aboutSection.point1": "✓ Местные гиды, знающие каждую историю",
  "aboutSection.point2": "✓ Частные экскурсии, без переполненных автобусов",
  "aboutSection.point3": "✓ Только депозит, остальное в день экскурсии",
  "aboutSection.more": "Подробнее о нас →",

  // Blog section (home)
  "blogSection.eyebrow": "ИЗ НАШЕГО БЛОГА",
  "blogSection.title": "Истории из Египта",
  "blogSection.viewAll": "Смотреть все статьи →",

  // FAQ
  "faq.eyebrow": "ВОПРОСЫ?",
  "faq.title": "Часто задаваемые вопросы",
  "faq.1.q": "Как забронировать экскурсию?",
  "faq.1.a": "Заполните форму бронирования на странице экскурсии или напишите нам в WhatsApp. Мы подтвердим день и согласуем все детали.",
  "faq.2.q": "Как оплатить?",
  "faq.2.a": "Вы переводите часть суммы в качестве депозита, а остальное платите в день экскурсии. Онлайн-оплата не нужна.",
  "faq.3.q": "Экскурсия частная?",
  "faq.3.a": "Да, наши экскурсии на целый день частные — только вы, ваша группа и ваш местный гид.",
  "faq.4.q": "Что входит в цену?",
  "faq.4.a": "В цену входят местный гид, частный транспорт и входные билеты. Личные расходы и чаевые не включены.",
  "faq.5.q": "Можно ли изменить дату бронирования?",
  "faq.5.a": "Да, напишите нам в WhatsApp, и мы перенесём ваше бронирование на другой день, если он свободен.",

  // Contact section (home)
  "contactSection.eyebrow": "СВЯЖИТЕСЬ С НАМИ",
  "contactSection.title": "Давайте спланируем ваш идеальный день",
  "contactSection.text": "Есть вопрос об экскурсии или круизе? Напишите нам в WhatsApp, и мы ответим, чтобы подтвердить ваш день, шаг за шагом.",
  "contactSection.hours": "⏰ Ежедневно с 9:00 до 22:00",
  "contactSection.location": "📍 Каир, Гиза и Александрия",
  "contactSection.contactPage": "Страница контактов →",

  // Final CTA (currently unused on home, kept translated)
  "finalCta.title": "Готовы к своему идеальному дню?",
  "finalCta.text": "Посмотрите наши экскурсии, выберите свой день в Египте, а мы подтвердим всё в WhatsApp.",

  // Search overlay
  "search.placeholder": "Поиск экскурсий и историй…",
  "search.close": "Закрыть поиск",
  "search.tour": "Экскурсия",
  "search.blog": "Блог",
  "search.noResults": "По запросу «{query}» пока ничего не найдено.",
  "search.typeMore": "Введите минимум 2 буквы — попробуйте «Гиза» или «Нил».",

  // Tours page
  "tours.eyebrow": "НАШИ ЭКСКУРСИИ",
  "tours.title": "Куда отправимся сегодня?",
  "tours.subtitle": "Экскурсии на целый день в Каире, Гизе и Александрии, а также ужин-круизы по Нилу — частный гид, встреча в отеле и подтверждение в WhatsApp.",
  "tours.pickCity": "Выберите город ниже или воспользуйтесь фильтрами, чтобы найти свой идеальный день.",
  "tours.loadError.title": "Не удалось загрузить экскурсии",
  "tours.loadError.text": "Пожалуйста, попробуйте позже.",
  "tours.imageAlt": "Круиз по Нилу на закате",

  // Tours filter
  "filter.giza.text": "Пирамиды и Сфинкс",
  "filter.cairo.text": "Старый Каир и Цитадель",
  "filter.alexandria.text": "Море и история",
  "filter.cruise.text": "Ужин на Ниле",
  "filter.fayoum.text": "Водопады и природа",
  "filter.tourCount": "{count} экскурсий",
  "filter.tourCountOne": "1 экскурсия",
  "filter.tapToClear": "Нажмите, чтобы сбросить",
  "filter.tapToFilter": "Нажмите, чтобы отфильтровать",
  "filter.destination": "Направление",
  "filter.allDestinations": "Все направления",
  "filter.duration": "Продолжительность",
  "filter.any": "Любая",
  "filter.halfDay": "Полдня",
  "filter.fullDay": "Целый день",
  "filter.maxPrice": "Макс. цена: ${price}",
  "filter.showing": "Показано {shown} из {total} экскурсий",
  "filter.showingIn": "Показано {shown} из {total} экскурсий: {city}",
  "filter.privateGuidePickup": "Частный гид • Встреча в отеле",
  "filter.noMatch": "По этим фильтрам экскурсий пока нет. Попробуйте увеличить максимальную цену или выбрать другой город.",

  // Tour details
  "tour.backToTours": "← Назад к экскурсиям",
  "tour.notFound": "Экскурсия не найдена",
  "tour.lovedByGuests": "★ {rating} — Наши гости нас любят",
  "tour.aboutThisTour": "ОБ ЭТОЙ ЭКСКУРСИИ",
  "tour.included": "Включено",
  "tour.excluded": "Не включено",
  "tour.whatsappToBook": "Забронировать в WhatsApp",
  "tour.guideLanguages": "🌍 Гид доступен на английском, испанском, французском, русском и турецком языках",
  "tour.photo": "Фото {n}",

  // Booking form
  "booking.title": "Забронировать эту экскурсию",
  "booking.yourName": "Ваше имя",
  "booking.whatsappNumber": "Номер WhatsApp",
  "booking.date": "Дата",
  "booking.guests": "Гости",
  "booking.send": "Отправить заявку на бронирование",
  "booking.error": "Не удалось отправить бронирование. Пожалуйста, попробуйте ещё раз.",
  "booking.success": "Спасибо, {name}! Ваша заявка на бронирование «{title}» на {date} для {guests} гостей получена. Ваш код бронирования — {code}, сохраните его, чтобы следить за поездкой на странице «Моё бронирование». Мы свяжемся с вами в WhatsApp для подтверждения.",

  // Review form + list
  "review.title": "Оставить отзыв",
  "review.namePlaceholder": "Ваше имя, как в бронировании",
  "review.yourRating": "Ваша оценка",
  "review.star": "{n} звезда",
  "review.stars": "{n} звёзд",
  "review.commentPlaceholder": "Как прошёл ваш день?",
  "review.photoOptional": "Ваше фото (необязательно)",
  "review.send": "Отправить отзыв",
  "review.onlyBooked": "Извините, оставить отзыв могут только клиенты, забронировавшие эту экскурсию.",
  "review.uploadError": "Не удалось загрузить ваше фото: {message}",
  "review.sendError": "Не удалось отправить ваш отзыв: {message}",
  "review.success": "Спасибо, {name}! Ваш отзыв получен и ожидает одобрения.",
  "review.listTitle": "Отзывы",
  "review.noneYet": "Отзывов пока нет.",

  // Blog page
  "blog.eyebrow": "ИСТОРИИ И СОВЕТЫ ПУТЕШЕСТВЕННИКАМ",
  "blog.title": "Наш блог",
  "blog.subtitle": "Истории путешествий, советы и кухня из наших дней в Каире, Гизе, Александрии и на Ниле.",
  "blog.noArticles": "Статей пока нет. Добавьте первую статью из панели администратора.",
  "blog.searchPlaceholder": "Поиск историй…",
  "blog.all": "Все",
  "blog.noMatch": "По вашему поиску статей пока нет.",
  "blog.featured": "Избранное",
  "blog.latestStory": "ПОСЛЕДНЯЯ ИСТОРИЯ",
  "blog.readStory": "Читать историю →",
  "blog.backToBlog": "← Назад к блогу",
  "blog.readyTitle": "Готовы прожить эту историю?",
  "blog.readyText": "Забронируйте экскурсию, о которой эта статья, с местным гидом и подтверждением в WhatsApp.",
  "blog.bookThisTour": "Забронировать эту экскурсию →",
  "blog.sidebarText": "Частные экскурсии на целый день и ужин-круизы по Нилу с местным гидом.",
  "blog.moreStories": "Ещё истории",

  // About page
  "about.eyebrow": "О NILE LIFE TRIP",
  "about.title": "Египет таким, каким его живут местные",
  "about.intro": "Nile Life Trip начался с простой идеи: один день в Египте должен ощущаться как история, а не как список дел. Мы отвезём вас к пирамидам Гизы, на улицы Старого Каира, к морю Александрии и на ужин-круиз по Нилу — с местным гидом, который любит эту страну так же сильно, как полюбите её вы.",
  "about.contactUs": "Связаться с нами",
  "about.howItWorks": "КАК ЭТО РАБОТАЕТ",
  "about.fourSteps": "Ваш день в четырёх шагах",
  "about.step1.title": "Напишите нам в WhatsApp",
  "about.step1.text": "Расскажите нам вашу дату, размер группы и день, о котором вы мечтаете. Мы отвечаем ежедневно с 9:00 до 22:00 по каирскому времени.",
  "about.step2.title": "Согласуйте всё заранее",
  "about.step2.text": "Прозрачная цена, частный гид и встреча в отеле в Каире или Гизе. Вы вносите только депозит для подтверждения, а остальное — в день экскурсии.",
  "about.step3.title": "Гид встречает вас",
  "about.step3.text": "Местный гид, родившийся здесь, встречает вас в отеле — без переполненных автобусов и спешки, ваш день в вашем темпе.",
  "about.step4.title": "Проживите идеальный день",
  "about.step4.text": "Пирамиды, Старый Каир, Александрия или ужин-круиз по Нилу с поддержкой в WhatsApp от первого сообщения до последней остановки.",
  "about.photo.nile": "Нил",
  "about.photo.cairoDays": "Дни в Каире",

  // Contact page + form
  "contact.eyebrow": "СВЯЖИТЕСЬ С НАМИ",
  "contact.title": "Давайте спланируем ваш идеальный день",
  "contact.subtitle": "Есть вопрос об экскурсии или круизе? Напишите нам в WhatsApp, и мы ответим, чтобы подтвердить ваш день, шаг за шагом.",
  "contact.whatsappTitle": "💬 WhatsApp — самый быстрый способ",
  "contact.whatsappText": "Напишите нам, укажите дату и размер группы, и мы подтвердим вашу экскурсию.",
  "contact.whereTitle": "📍 Где мы работаем",
  "contact.whereText": "Экскурсии на целый день в Каире, Гизе и Александрии, а также ужин-круизы по Нилу в Каире. Встреча в вашем отеле в Каире или Гизе.",
  "contact.whenTitle": "⏰ Когда мы отвечаем",
  "contact.whenText": "Ежедневно с 9:00 до 22:00 (по каирскому времени). Обычно мы отвечаем в WhatsApp в течение часа.",
  "contact.browseTours": "Смотреть экскурсии →",
  "contactForm.title": "Отправьте нам сообщение",
  "contactForm.name": "Ваше имя",
  "contactForm.whatsapp": "Номер WhatsApp",
  "contactForm.message": "Ваше сообщение — дата, размер группы, вопросы...",
  "contactForm.send": "Отправить сообщение",
  "contactForm.replyNote": "Мы отвечаем в WhatsApp и по электронной почте.",
  "contactForm.error": "Не удалось отправить ваше сообщение. Пожалуйста, попробуйте написать в WhatsApp.",
  "contactForm.success": "Спасибо, {name}! Ваше сообщение получено. Мы скоро ответим.",
  "contactForm.tour.giza": "Экскурсия к пирамидам Гизы на день",
  "contactForm.tour.cairo": "Экскурсия по Старому Каиру",
  "contactForm.tour.alexandria": "Экскурсия в Александрию на день",
  "contactForm.tour.cruise": "Ужин-круиз по Нилу",
  "contactForm.tour.other": "Что-то другое",

  // Gallery page
  "galleryPage.title": "Египет глазами наших гостей",
  "galleryPage.subtitle": "Настоящие моменты из Гизы, Каира, Александрии и с Нила. Нажмите на место, чтобы увидеть его фото.",
  "galleryPage.imageAlt": "Гавань Александрии",

  // My Booking page
  "myBooking.eyebrow": "МОЁ БРОНИРОВАНИЕ",
  "myBooking.title": "Ваша поездка, шаг за шагом",
  "myBooking.subtitle": "Введите код бронирования ИЛИ номер WhatsApp — достаточно одного из них — чтобы увидеть детали поездки, депозит и оставшуюся сумму.",
  "myBooking.code": "Код бронирования",
  "myBooking.or": "— ИЛИ —",
  "myBooking.whatsapp": "Номер WhatsApp",
  "myBooking.searching": "Ищем…",
  "myBooking.show": "Показать моё бронирование",
  "myBooking.enterOne": "Введите код бронирования или номер WhatsApp — достаточно одного из них.",
  "myBooking.notFound": "Мы не нашли бронирование с этим кодом или номером телефона. Проверьте и попробуйте ещё раз или напишите нам в WhatsApp.",
  "myBooking.guests": "{count} гостей",
  "myBooking.codeLabel": "Код",
  "myBooking.total": "Итого",
  "myBooking.depositPaid": "Депозит внесён",
  "myBooking.leftToPay": "Осталось оплатить",
  "myBooking.carComing": "🚗 Ваша машина уже выехала и едет вас встречать. Пожалуйста, будьте готовы в месте встречи у отеля.",
  "myBooking.status.pending": "⏳ Ожидает подтверждения",
  "myBooking.status.confirmed": "✅ Подтверждено",
  "myBooking.status.car_on_way": "🚗 Ваша машина в пути",
  "myBooking.status.completed": "🎉 Поездка завершена",
  "myBooking.status.cancelled": "❌ Отменено",

  // 404
  "notFound.title": "Страница не найдена",
  "notFound.text": "Извините, этой страницы не существует.",
  "notFound.backHome": "На главную",
  // Metadata (SEO titles/descriptions)
  "meta.home.title": "Nile Life Trip | Экскурсии на день и полдня и ужин-круизы по Нилу",
  "meta.home.description": "Частные экскурсии на целый день и полдня в Каире, Гизе, Александрии и Файюме, а также ужин-круизы по Нилу. Местный гид, встреча в отеле и подтверждение в WhatsApp.",
  "meta.tours.title": "Экскурсии на день и полдня и круизы по Нилу",
  "meta.tours.description": "Посмотрите частные экскурсии на целый день и полдня в Каире, Гизе, Александрии и Файюме, а также ужин-круизы по Нилу. Встреча в отеле и подтверждение в WhatsApp.",
  "meta.blog.title": "Блог | Nile Life Trip",
  "meta.blog.description": "Истории путешествий по Египту: Гиза, Каир, Александрия и Нил.",
  "meta.about.title": "О нас",
  "meta.about.description": "Nile Life Trip специализируется на частных экскурсиях на целый день и полдня и ужин-круизах по Нилу в Каире, Гизе, Александрии и Файюме.",
  "meta.contact.title": "Связаться с нами",
  "meta.contact.description": "Напишите Nile Life Trip в WhatsApp, чтобы спланировать частную экскурсию на день в Каире, Гизе, Александрии или Файюме, либо ужин-круиз по Нилу.",
  "meta.gallery.title": "Галерея | Nile Life Trip",
  "meta.gallery.description": "Фото с наших экскурсий на день в Гизе, Каире и Александрии и ужин-круизов по Нилу.",
  "meta.tourNotFound.title": "Экскурсия не найдена | Nile Life Trip",
  "meta.tourNotFound.description": "Этой экскурсии не существует.",
  "common.readTime": "{n} мин чтения",
};

const tr: Dictionary = {
  // Header / navigation
  "nav.home": "Ana sayfa",
  "nav.tours": "Turlar",
  "nav.gallery": "Galeri",
  "nav.blog": "Blog",
  "nav.contact": "İletişim",
  "nav.about": "Hakkımızda",
  "nav.myBooking": "🎫 Rezervasyonum",
  "nav.search": "Ara",
  "nav.menu": "Menü",
  "nav.language": "Dil",
  "header.hours": "⏰ Her gün 09.00 – 22.00",

  // Footer
  "footer.tagline": "Mısır'ı tek mükemmel günde görün — Kahire, Giza ve İskenderiye'de özel günübirlik turlar ve akşam yemekli Nil turları.",
  "footer.chatWhatsApp": "💬 WhatsApp'tan yazın",
  "footer.payment": "💳 Visa, Mastercard ve varışta nakit kabul ediyoruz",
  "footer.explore": "Keşfedin",
  "footer.allTours": "Tüm Turlar",
  "footer.aboutUs": "Hakkımızda",
  "footer.contactUs": "İletişim",
  "footer.popularTours": "Popüler Turlar",
  "footer.popular.giza": "Giza, Sakkara ve Memfis",
  "footer.popular.alexandria": "İskenderiye Günübirlik Turu",
  "footer.popular.cruise": "Akşam Yemekli Nil Turu",
  "footer.contact": "İletişim",
  "footer.location": "📍 Kahire, Giza ve İskenderiye",
  "footer.hours": "⏰ Her gün, 09.00 – 22.00",
  "footer.rights": "© 2026 Nile Life Trip — Mısır'ı Tek Mükemmel Günde Görün. Tüm hakları saklıdır.",
  "footer.nileSunset": "Nil'de gün batımı",

  // Shared
  "common.browseTours": "Turları Keşfedin",
  "common.chatWhatsApp": "WhatsApp'tan yazın",
  "common.details": "Detaylar →",
  "common.from": "Fiyat",
  "common.perPerson": "/ kişi",
  "common.topRated": "Çok beğenildi",
  "common.tagline": "Mısır'ı Tek Mükemmel Günde Görün",
  "common.close": "Kapat",

  // Hero
  "hero.eyebrow": "Kahire • Giza • İskenderiye • Nil Turları",
  "hero.lovedByGuests": "★ 5,0 — Misafirlerimiz çok sevdi",
  "hero.guestRating": "Misafir puanı",
  "hero.dayToursCruises": "Günübirlik turlar ve Nil turları",
  "hero.happyGuests": "Mutlu misafir",
  "hero.guideLanguages": "Rehber dilleri",
  "hero.slide": "{n}. slayt",
  "hero.previousSlide": "Önceki slayt",
  "hero.nextSlide": "Sonraki slayt",
  "hero.fallback1.title": "Mısır'ı Tek Mükemmel Günde Görün",
  "hero.fallback1.subtitle": "Yerel rehber ve WhatsApp onayıyla özel günübirlik turlar ve akşam yemekli Nil turları.",
  "hero.fallback2.title": "Giza Piramitleri Günübirlik Turu",
  "hero.fallback2.subtitle": "Yerel rehber eşliğinde Piramitler, Sfenks ve Vadi Tapınağı.",
  "hero.fallback3.title": "Akşam Yemekli Nil Turu",
  "hero.fallback3.subtitle": "Gece Nil'de akşam yemeği ve gösteri.",
  "hero.fallback4.title": "İskenderiye Günübirlik Turu",
  "hero.fallback4.subtitle": "Kayıtbay Kalesi ve deniz kıyısındaki Corniche.",

  // Choose your day
  "choose.eyebrow": "GÜNÜNÜZÜ SEÇİN",
  "choose.title": "Unutamayacağınız günü seçin",
  "choose.subtitle": "Mısır'ı tek mükemmel günde görmenin dört yolu — bir fotoğrafa dokunun ve yolculuğunuza başlayın.",
  "choose.explore": "Keşfedin →",
  "choose.giza.title": "Giza Günü",
  "choose.giza.text": "Piramitler, Sfenks ve Vadi Tapınağı",
  "choose.cairo.title": "Kahire Günü",
  "choose.cairo.text": "Eski Kahire, Kale ve Han el-Halili",
  "choose.alexandria.title": "İskenderiye Günü",
  "choose.alexandria.text": "Kayıtbay Kalesi ve deniz kıyısındaki Corniche",
  "choose.cruise.title": "Nil Turu",
  "choose.cruise.text": "Gece Nil'de akşam yemeği ve gösteri",

  // Popular tours
  "popular.eyebrow": "POPÜLER TURLAR",
  "popular.title": "Misafirlerimizin sevdiği günler",
  "popular.subtitle": "Yerel rehber ve WhatsApp onayıyla özel günübirlik turlar ve Nil turları.",
  "popular.imageAlt": "Giza Piramitleri",

  // Gallery
  "gallery.eyebrow": "GALERİ",
  "gallery.title": "Mısır'ı misafirlerimizin gözünden görün",
  "gallery.subtitle": "Tüm fotoğraflarını görmek için bir yere dokunun.",
  "gallery.photosComingSoon": "Fotoğraflar yakında geliyor",
  "gallery.photoCount": "{count} fotoğraf",
  "gallery.photoCountOne": "1 fotoğraf",
  "gallery.allPhotos": "Tüm fotoğraflar",
  "gallery.placePhotos": "{place} fotoğrafları",
  "gallery.backToAll": "← Tüm yerlere dön",
  "gallery.noPhotos": "Bu yer için henüz fotoğraf yok.",
  "gallery.showMore": "Daha fazla fotoğraf göster ({count} kaldı)",
  "gallery.photoAlt": "Galeri fotoğrafı",

  // Why us
  "why.eyebrow": "NEDEN NILE LIFE TRIP?",
  "why.title": "Mısır'ı seven insanlarla seyahat edin",
  "why.guide.title": "Yerel rehber, sizin dilinizde",
  "why.guide.text": "İngilizce, İspanyolca, Fransızca, Rusça veya Türkçe konuşan yerel bir rehberle keşfedin.",
  "why.whatsapp.title": "WhatsApp ile onay",
  "why.whatsapp.text": "Rezervasyonunuzu WhatsApp üzerinden adım adım onaylıyoruz.",
  "why.deposit.title": "Sadece kapora ödeyin",
  "why.deposit.text": "Tutarın bir kısmını kapora olarak ödersiniz, kalanını tur günü ödersiniz.",

  // Booking steps
  "steps.eyebrow": "REZERVASYON NASIL YAPILIR?",
  "steps.title": "3 kolay adımda rezervasyon yapın",
  "steps.1.title": "Talebinizi gönderin",
  "steps.1.text": "Tur sayfasındaki rezervasyon formunu doldurun.",
  "steps.2.title": "WhatsApp'tan onaylıyoruz",
  "steps.2.text": "WhatsApp'tan yanıt verip günü sizinle birlikte kararlaştırıyoruz.",
  "steps.3.title": "Kapora ödeyin",
  "steps.3.text": "Tutarın bir kısmını kapora olarak gönderirsiniz, kalanını tur günü ödersiniz.",

  // Reviews (home)
  "reviews.eyebrow": "MİSAFİRLERİMİZ NE DİYOR?",
  "reviews.title": "Misafirlerimiz çok sevdi",
  "reviews.fromRealGuests": "★ 5,0 — gerçekten rezervasyon yapan misafirlerden",
  "reviews.noneYet": "Henüz yorum yok — gününüzü paylaşan ilk kişi siz olun.",
  "reviews.imageAlt": "Akşam yemekli Nil turu",

  // About section (home)
  "aboutSection.eyebrow": "HAKKIMIZDA",
  "aboutSection.title": "Mısır'ı tek mükemmel günde görmenize yardımcı oluyoruz",
  "aboutSection.text": "Mısır'da bir gün, yapılacaklar listesi gibi değil, bir hikâye gibi hissettirmelidir. Sizi Giza Piramitleri'ne, Eski Kahire'nin sokaklarına, İskenderiye'nin denizine ve Nil'de akşam yemekli bir tura götürüyoruz — bu ülkeyi sizin de seveceğiniz kadar seven yerel bir rehberle.",
  "aboutSection.point1": "✓ Her hikâyeyi bilen yerel rehberler",
  "aboutSection.point2": "✓ Özel günler, kalabalık otobüsler yok",
  "aboutSection.point3": "✓ Sadece kapora ödeyin, kalanı tur günü",
  "aboutSection.more": "Hakkımızda Daha Fazlası →",

  // Blog section (home)
  "blogSection.eyebrow": "BLOGUMUZDAN",
  "blogSection.title": "Mısır'dan hikâyeler",
  "blogSection.viewAll": "Tüm Yazıları Görün →",

  // FAQ
  "faq.eyebrow": "SORULARINIZ MI VAR?",
  "faq.title": "Sıkça sorulan sorular",
  "faq.1.q": "Tur rezervasyonu nasıl yapılır?",
  "faq.1.a": "Tur sayfasındaki rezervasyon formunu doldurun veya bize WhatsApp'tan yazın. Günü sizinle onaylayıp detayları kararlaştırıyoruz.",
  "faq.2.q": "Nasıl ödeme yaparım?",
  "faq.2.a": "Tutarın bir kısmını kapora olarak gönderirsiniz, kalanını tur günü ödersiniz. Çevrimiçi ödeme gerekmez.",
  "faq.3.q": "Tur özel mi?",
  "faq.3.a": "Evet, günübirlik turlarımız özeldir — sadece siz, grubunuz ve yerel rehberiniz.",
  "faq.4.q": "Fiyata neler dahil?",
  "faq.4.a": "Yerel rehber, özel ulaşım ve giriş biletleri dahildir. Kişisel harcamalar ve bahşişler dahil değildir.",
  "faq.5.q": "Rezervasyon tarihimi değiştirebilir miyim?",
  "faq.5.a": "Evet, bize WhatsApp'tan yazın; müsaitse rezervasyonunuzu başka bir güne alalım.",

  // Contact section (home)
  "contactSection.eyebrow": "BİZE ULAŞIN",
  "contactSection.title": "Mükemmel gününüzü planlayalım",
  "contactSection.text": "Bir tur veya Nil turu hakkında sorunuz mu var? Bize WhatsApp'tan yazın, gününüzü adım adım onaylamak için yanıt verelim.",
  "contactSection.hours": "⏰ Her gün, 09.00 – 22.00",
  "contactSection.location": "📍 Kahire, Giza ve İskenderiye",
  "contactSection.contactPage": "İletişim Sayfası →",

  // Final CTA (currently unused on home, kept translated)
  "finalCta.title": "Mükemmel gününüze hazır mısınız?",
  "finalCta.text": "Turlarımızı inceleyin, Mısır'daki gününüzü seçin, her şeyi WhatsApp'tan onaylayalım.",

  // Search overlay
  "search.placeholder": "Tur ve hikâye arayın…",
  "search.close": "Aramayı kapat",
  "search.tour": "Tur",
  "search.blog": "Blog",
  "search.noResults": "“{query}” için henüz sonuç yok.",
  "search.typeMore": "En az 2 harf yazın — “Giza” veya “Nil” deneyin.",

  // Tours page
  "tours.eyebrow": "TURLARIMIZ",
  "tours.title": "Bugün nereye?",
  "tours.subtitle": "Kahire, Giza ve İskenderiye'de günübirlik turlar ve akşam yemekli Nil turları — özel rehber, otelden alma ve WhatsApp ile onay.",
  "tours.pickCity": "Aşağıdan bir şehir seçin veya mükemmel gününüzü bulmak için filtreleri kullanın.",
  "tours.loadError.title": "Turlar yüklenemedi",
  "tours.loadError.text": "Lütfen daha sonra tekrar deneyin.",
  "tours.imageAlt": "Gün batımında Nil turu",

  // Tours filter
  "filter.giza.text": "Piramitler ve Sfenks",
  "filter.cairo.text": "Eski Kahire ve Kale",
  "filter.alexandria.text": "Deniz ve tarih",
  "filter.cruise.text": "Nil'de akşam yemeği",
  "filter.fayoum.text": "Şelaleler ve doğa",
  "filter.tourCount": "{count} tur",
  "filter.tourCountOne": "1 tur",
  "filter.tapToClear": "Temizlemek için dokunun",
  "filter.tapToFilter": "Filtrelemek için dokunun",
  "filter.destination": "Destinasyon",
  "filter.allDestinations": "Tüm destinasyonlar",
  "filter.duration": "Süre",
  "filter.any": "Fark etmez",
  "filter.halfDay": "Yarım gün",
  "filter.fullDay": "Tam gün",
  "filter.maxPrice": "Maksimum fiyat: ${price}",
  "filter.showing": "{total} turdan {shown} tanesi gösteriliyor",
  "filter.showingIn": "{city} için {total} turdan {shown} tanesi gösteriliyor",
  "filter.privateGuidePickup": "Özel rehber • Otelden alma",
  "filter.noMatch": "Bu filtrelere uyan tur henüz yok. Daha yüksek bir maksimum fiyat veya başka bir şehir deneyin.",

  // Tour details
  "tour.backToTours": "← Turlara Dön",
  "tour.notFound": "Tur bulunamadı",
  "tour.lovedByGuests": "★ {rating} — Misafirlerimiz çok sevdi",
  "tour.aboutThisTour": "Bu tur hakkında",
  "tour.included": "Dahil olanlar",
  "tour.excluded": "Dahil olmayanlar",
  "tour.whatsappToBook": "WhatsApp ile Rezervasyon",
  "tour.guideLanguages": "🌍 Rehber İngilizce, İspanyolca, Fransızca, Rusça ve Türkçe mevcuttur",
  "tour.photo": "Fotoğraf {n}",

  // Booking form
  "booking.title": "Bu tur için rezervasyon yapın",
  "booking.yourName": "Adınız",
  "booking.whatsappNumber": "WhatsApp numaranız",
  "booking.date": "Tarih",
  "booking.guests": "Misafir sayısı",
  "booking.send": "Rezervasyon talebini gönderin",
  "booking.error": "Rezervasyonunuz gönderilemedi. Lütfen tekrar deneyin.",
  "booking.success": "Teşekkürler {name}! {date} tarihinde {guests} misafir için {title} rezervasyon talebiniz alındı. Rezervasyon kodunuz: {code} — yolculuğunuzu Rezervasyonum sayfasından takip etmek için saklayın. Onaylamak için size WhatsApp'tan ulaşacağız.",

  // Review form + list
  "review.title": "Yorum bırakın",
  "review.namePlaceholder": "Rezervasyonunuzdaki adınız",
  "review.yourRating": "Puanınız",
  "review.star": "{n} yıldız",
  "review.stars": "{n} yıldız",
  "review.commentPlaceholder": "Gününüz nasıldı?",
  "review.photoOptional": "Fotoğrafınız (isteğe bağlı)",
  "review.send": "Yorumu gönderin",
  "review.onlyBooked": "Üzgünüz, yalnızca bu turu rezerve eden müşteriler yorum bırakabilir.",
  "review.uploadError": "Fotoğrafınız yüklenemedi: {message}",
  "review.sendError": "Yorumunuz gönderilemedi: {message}",
  "review.success": "Teşekkürler {name}! Yorumunuz alındı ve onay bekliyor.",
  "review.listTitle": "Yorumlar",
  "review.noneYet": "Henüz yorum yok.",

  // Blog page
  "blog.eyebrow": "HİKÂYELER VE SEYAHAT İPUÇLARI",
  "blog.title": "Blogumuz",
  "blog.subtitle": "Kahire, Giza, İskenderiye ve Nil'deki günlerimizden seyahat hikâyeleri, ipuçları ve yemekler.",
  "blog.noArticles": "Henüz yazı yok. İlk yazınızı yönetici panelinden ekleyin.",
  "blog.searchPlaceholder": "Hikâye arayın…",
  "blog.all": "Tümü",
  "blog.noMatch": "Aramanızla eşleşen yazı henüz yok.",
  "blog.featured": "Öne çıkan",
  "blog.latestStory": "En yeni hikâye",
  "blog.readStory": "Hikâyeyi okuyun →",
  "blog.backToBlog": "← Bloga Dön",
  "blog.readyTitle": "Bu hikâyeyi yaşamaya hazır mısınız?",
  "blog.readyText": "Bu yazının arkasındaki turu yerel rehber ve WhatsApp onayıyla rezerve edin.",
  "blog.bookThisTour": "Bu turu rezerve edin →",
  "blog.sidebarText": "Yerel rehber eşliğinde özel günübirlik turlar ve akşam yemekli Nil turları.",
  "blog.moreStories": "Daha fazla hikâye",

  // About page
  "about.eyebrow": "NILE LIFE TRIP HAKKINDA",
  "about.title": "Mısır, yerlilerin yaşadığı gibi",
  "about.intro": "Nile Life Trip basit bir fikirle başladı: Mısır'da bir gün, yapılacaklar listesi gibi değil, bir hikâye gibi hissettirmelidir. Sizi Giza Piramitleri'ne, Eski Kahire'nin sokaklarına, İskenderiye'nin denizine ve Nil'de akşam yemekli bir tura götürüyoruz — bu ülkeyi sizin de seveceğiniz kadar seven yerel bir rehberle.",
  "about.contactUs": "Bize Ulaşın",
  "about.howItWorks": "Nasıl çalışır?",
  "about.fourSteps": "Gününüz, dört adımda",
  "about.step1.title": "Bize WhatsApp'tan yazın",
  "about.step1.text": "Tarihinizi, grup büyüklüğünüzü ve hayalinizdeki günü bize anlatın. Her gün Kahire saatiyle 09.00 – 22.00 arasında yanıt veriyoruz.",
  "about.step2.title": "Her şeyi önceden kararlaştırın",
  "about.step2.text": "Net fiyat, özel rehber ve Kahire veya Giza'da otelden alma. Onaylamak için sadece kapora ödersiniz, kalanını tur günü ödersiniz.",
  "about.step3.title": "Rehberiniz sizi karşılar",
  "about.step3.text": "Burada doğmuş yerel bir rehber sizi otelinizde karşılar — kalabalık otobüsler yok, acele yok, gününüz sizin temponuzda.",
  "about.step4.title": "Mükemmel günü yaşayın",
  "about.step4.text": "Piramitler, Eski Kahire, İskenderiye veya Nil'de akşam yemekli tur; ilk mesajdan son durağa kadar WhatsApp desteğiyle.",
  "about.photo.nile": "Nil",
  "about.photo.cairoDays": "Kahire günleri",

  // Contact page + form
  "contact.eyebrow": "BİZE ULAŞIN",
  "contact.title": "Mükemmel gününüzü planlayalım",
  "contact.subtitle": "Bir tur veya Nil turu hakkında sorunuz mu var? Bize WhatsApp'tan yazın, gününüzü adım adım onaylamak için yanıt verelim.",
  "contact.whatsappTitle": "💬 WhatsApp — en hızlı yol",
  "contact.whatsappText": "Bizimle sohbet edin, tarihinizi ve grup büyüklüğünüzü söyleyin, turunuzu onaylayalım.",
  "contact.whereTitle": "📍 Nerelerde hizmet veriyoruz?",
  "contact.whereText": "Kahire, Giza ve İskenderiye'de günübirlik turlar ve Kahire'de akşam yemekli Nil turları. Kahire veya Giza'daki otelinizden alma.",
  "contact.whenTitle": "⏰ Ne zaman yanıt veriyoruz?",
  "contact.whenText": "Her gün, 09.00 – 22.00 (Kahire saatiyle). Genellikle WhatsApp'ta bir saat içinde yanıt veriyoruz.",
  "contact.browseTours": "Turları Keşfedin →",
  "contactForm.title": "Bize mesaj gönderin",
  "contactForm.name": "Adınız",
  "contactForm.whatsapp": "WhatsApp numaranız",
  "contactForm.message": "Mesajınız — tarih, grup büyüklüğü, sorular...",
  "contactForm.send": "Mesajı gönderin",
  "contactForm.replyNote": "WhatsApp ve e-posta ile yanıt veriyoruz.",
  "contactForm.error": "Mesajınız gönderilemedi. Lütfen bunun yerine WhatsApp'ı deneyin.",
  "contactForm.success": "Teşekkürler {name}! Mesajınız alındı. Yakında yanıt vereceğiz.",
  "contactForm.tour.giza": "Giza Piramitleri Günübirlik Turu",
  "contactForm.tour.cairo": "Kahire Eski Şehir Turu",
  "contactForm.tour.alexandria": "İskenderiye Günübirlik Turu",
  "contactForm.tour.cruise": "Akşam Yemekli Nil Turu",
  "contactForm.tour.other": "Başka bir şey",

  // Gallery page
  "galleryPage.title": "Mısır, misafirlerimizin gözünden",
  "galleryPage.subtitle": "Giza, Kahire, İskenderiye ve Nil'den gerçek anlar. Fotoğraflarını görmek için bir yere dokunun.",
  "galleryPage.imageAlt": "İskenderiye limanı",

  // My Booking page
  "myBooking.eyebrow": "REZERVASYONUM",
  "myBooking.title": "Yolculuğunuz, adım adım",
  "myBooking.subtitle": "Yolculuk detaylarınızı, kaporanızı ve ödemeniz gereken kalan tutarı görmek için rezervasyon kodunuzu VEYA WhatsApp numaranızı girin — biri yeterlidir.",
  "myBooking.code": "Rezervasyon kodu",
  "myBooking.or": "— VEYA —",
  "myBooking.whatsapp": "WhatsApp numaranız",
  "myBooking.searching": "Aranıyor…",
  "myBooking.show": "Rezervasyonumu göster",
  "myBooking.enterOne": "Rezervasyon kodunuzu veya WhatsApp numaranızı girin — biri yeterlidir.",
  "myBooking.notFound": "Bu kod veya telefon numarasıyla bir rezervasyon bulamadık. Kontrol edip tekrar deneyin veya bize WhatsApp'tan yazın.",
  "myBooking.guests": "{count} misafir",
  "myBooking.codeLabel": "Kod",
  "myBooking.total": "Toplam",
  "myBooking.depositPaid": "Ödenen kapora",
  "myBooking.leftToPay": "Ödenecek kalan tutar",
  "myBooking.carComing": "🚗 Aracınız yola çıktı ve sizi karşılamaya geliyor. Lütfen otelinizin karşılama noktasında hazır olun.",
  "myBooking.status.pending": "⏳ Onay bekleniyor",
  "myBooking.status.confirmed": "✅ Onaylandı",
  "myBooking.status.car_on_way": "🚗 Aracınız yolda",
  "myBooking.status.completed": "🎉 Yolculuk tamamlandı",
  "myBooking.status.cancelled": "❌ İptal edildi",

  // 404
  "notFound.title": "Sayfa bulunamadı",
  "notFound.text": "Üzgünüz, bu sayfa mevcut değil.",
  "notFound.backHome": "Ana sayfaya dön",
  // Metadata (SEO titles/descriptions)
  "meta.home.title": "Nile Life Trip | Günübirlik Turlar, Yarım Günlük Turlar ve Akşam Yemekli Nil Turları",
  "meta.home.description": "Kahire, Giza, İskenderiye ve Fayyum'da özel günübirlik ve yarım günlük turlar ve akşam yemekli Nil turları. Yerel rehber, otelden alma ve WhatsApp ile onay.",
  "meta.tours.title": "Günübirlik Turlar, Yarım Günlük Turlar ve Nil Turları",
  "meta.tours.description": "Kahire, Giza, İskenderiye ve Fayyum'da özel günübirlik ve yarım günlük turları ve akşam yemekli Nil turlarını keşfedin. Otelden alma ve WhatsApp ile onay.",
  "meta.blog.title": "Blog | Nile Life Trip",
  "meta.blog.description": "Mısır'dan seyahat hikâyeleri: Giza, Kahire, İskenderiye ve Nil.",
  "meta.about.title": "Hakkımızda",
  "meta.about.description": "Nile Life Trip, Kahire, Giza, İskenderiye ve Fayyum'da özel günübirlik turlar, yarım günlük turlar ve akşam yemekli Nil turlarında uzmanlaşmıştır.",
  "meta.contact.title": "Bize Ulaşın",
  "meta.contact.description": "Kahire, Giza, İskenderiye veya Fayyum'da özel günübirlik turunuzu ya da akşam yemekli Nil turunuzu planlamak için Nile Life Trip'e WhatsApp'tan yazın.",
  "meta.gallery.title": "Galeri | Nile Life Trip",
  "meta.gallery.description": "Giza, Kahire ve İskenderiye'deki günübirlik turlarımızdan ve akşam yemekli Nil turlarından fotoğraflar.",
  "meta.tourNotFound.title": "Tur bulunamadı | Nile Life Trip",
  "meta.tourNotFound.description": "Bu tur mevcut değil.",
  "common.readTime": "{n} dk okuma",
};

const de: Dictionary = {
  // Header / navigation
  "nav.home": "Start",
  "nav.tours": "Touren",
  "nav.gallery": "Galerie",
  "nav.blog": "Blog",
  "nav.contact": "Kontakt",
  "nav.about": "Über uns",
  "nav.myBooking": "🎫 Meine Buchung",
  "nav.search": "Suche",
  "nav.menu": "Menü",
  "nav.language": "Sprache",
  "header.hours": "⏰ Täglich 9–22 Uhr",

  // Footer
  "footer.tagline": "Ägypten an einem perfekten Tag — private Tagestouren in Kairo, Gizeh und Alexandria sowie Abendessen-Kreuzfahrten auf dem Nil.",
  "footer.chatWhatsApp": "💬 Per WhatsApp chatten",
  "footer.payment": "💳 Visa, Mastercard & Barzahlung bei Ankunft",
  "footer.explore": "Entdecken",
  "footer.allTours": "Alle Touren",
  "footer.aboutUs": "Über uns",
  "footer.contactUs": "Kontakt",
  "footer.popularTours": "Beliebte Touren",
  "footer.popular.giza": "Gizeh, Sakkara & Memphis",
  "footer.popular.alexandria": "Alexandria Tagestour",
  "footer.popular.cruise": "Abendessen-Kreuzfahrt auf dem Nil",
  "footer.contact": "Kontakt",
  "footer.location": "📍 Kairo, Gizeh & Alexandria",
  "footer.hours": "⏰ Täglich, 9–22 Uhr",
  "footer.rights": "© 2026 Nile Life Trip — Ägypten an einem perfekten Tag. Alle Rechte vorbehalten.",
  "footer.nileSunset": "Sonnenuntergang am Nil",

  // Shared
  "common.browseTours": "Touren ansehen",
  "common.chatWhatsApp": "Per WhatsApp chatten",
  "common.details": "Details →",
  "common.from": "ab",
  "common.perPerson": "/ Person",
  "common.topRated": "Top bewertet",
  "common.tagline": "Ägypten an einem perfekten Tag",
  "common.close": "Schließen",

  // Hero
  "hero.eyebrow": "Kairo • Gizeh • Alexandria • Nilkreuzfahrten",
  "hero.lovedByGuests": "★ 5,0 — Von Gästen geliebt",
  "hero.guestRating": "Bewertung",
  "hero.dayToursCruises": "Touren & Kreuzfahrten",
  "hero.happyGuests": "Zufriedene Gäste",
  "hero.guideLanguages": "Guide-Sprachen",
  "hero.slide": "Bild {n}",
  "hero.previousSlide": "Vorheriges Bild",
  "hero.nextSlide": "Nächstes Bild",
  "hero.fallback1.title": "Ägypten an einem perfekten Tag",
  "hero.fallback1.subtitle": "Private Tagestouren und Abendessen-Kreuzfahrten auf dem Nil, mit lokalem Guide und Bestätigung per WhatsApp.",
  "hero.fallback2.title": "Tagestour zu den Pyramiden von Gizeh",
  "hero.fallback2.subtitle": "Pyramiden, Sphinx und Taltempel mit einem lokalen Guide.",
  "hero.fallback3.title": "Abendessen-Kreuzfahrt auf dem Nil",
  "hero.fallback3.subtitle": "Abendessen und Show auf dem Nil bei Nacht.",
  "hero.fallback4.title": "Alexandria Tagestour",
  "hero.fallback4.subtitle": "Qaitbay-Zitadelle und die Corniche am Meer.",

  // Choose your day
  "choose.eyebrow": "WÄHLEN SIE IHREN TAG",
  "choose.title": "Wählen Sie den Tag, den Sie nie vergessen",
  "choose.subtitle": "Vier Wege, Ägypten an einem perfekten Tag zu erleben — tippen Sie auf ein Foto und starten Sie Ihre Reise.",
  "choose.explore": "Entdecken →",
  "choose.giza.title": "Gizeh-Tag",
  "choose.giza.text": "Pyramiden, Sphinx und Taltempel",
  "choose.cairo.title": "Kairo-Tag",
  "choose.cairo.text": "Alt-Kairo, die Zitadelle und Khan el-Khalili",
  "choose.alexandria.title": "Alexandria-Tag",
  "choose.alexandria.text": "Qaitbay-Zitadelle und die Corniche am Meer",
  "choose.cruise.title": "Nilkreuzfahrt",
  "choose.cruise.text": "Abendessen und Show auf dem Nil bei Nacht",

  // Popular tours
  "popular.eyebrow": "BELIEBTE TOUREN",
  "popular.title": "Diese Tage lieben unsere Gäste",
  "popular.subtitle": "Private Tagestouren und Nilkreuzfahrten, mit lokalem Guide und Bestätigung per WhatsApp.",
  "popular.imageAlt": "Pyramiden von Gizeh",

  // Gallery
  "gallery.eyebrow": "GALERIE",
  "gallery.title": "Ägypten durch die Augen unserer Gäste",
  "gallery.subtitle": "Tippen Sie auf einen Ort, um alle seine Fotos zu sehen.",
  "gallery.photosComingSoon": "Fotos folgen bald",
  "gallery.photoCount": "{count} Fotos",
  "gallery.photoCountOne": "1 Foto",
  "gallery.allPhotos": "Alle Fotos",
  "gallery.placePhotos": "Fotos: {place}",
  "gallery.backToAll": "← Zurück zu allen Orten",
  "gallery.noPhotos": "Für diesen Ort gibt es noch keine Fotos.",
  "gallery.showMore": "Mehr Fotos ({count} übrig)",
  "gallery.photoAlt": "Galeriefoto",

  // Why us
  "why.eyebrow": "WARUM NILE LIFE TRIP?",
  "why.title": "Reisen Sie mit Menschen, die Ägypten lieben",
  "why.guide.title": "Lokaler Guide, Ihre Sprache",
  "why.guide.text": "Entdecken Sie Ägypten mit einem lokalen Guide auf Englisch, Spanisch, Französisch, Russisch oder Türkisch.",
  "why.whatsapp.title": "Bestätigung per WhatsApp",
  "why.whatsapp.text": "Wir bestätigen Ihre Buchung Schritt für Schritt per WhatsApp.",
  "why.deposit.title": "Nur eine Anzahlung",
  "why.deposit.text": "Sie zahlen einen Teil als Anzahlung und den Rest am Tag der Tour.",

  // Booking steps
  "steps.eyebrow": "SO FUNKTIONIERT DIE BUCHUNG",
  "steps.title": "In 3 einfachen Schritten buchen",
  "steps.1.title": "Anfrage senden",
  "steps.1.text": "Füllen Sie das Buchungsformular auf der Tourenseite aus.",
  "steps.2.title": "Wir bestätigen per WhatsApp",
  "steps.2.text": "Wir antworten per WhatsApp und stimmen den Tag mit Ihnen ab.",
  "steps.3.title": "Anzahlung leisten",
  "steps.3.text": "Sie überweisen einen Teil als Anzahlung und zahlen den Rest am Tag der Tour.",

  // Reviews (home)
  "reviews.eyebrow": "DAS SAGEN UNSERE GÄSTE",
  "reviews.title": "Von unseren Gästen geliebt",
  "reviews.fromRealGuests": "★ 5,0 — von echten gebuchten Gästen",
  "reviews.noneYet": "Noch keine Bewertungen — teilen Sie als Erste Ihren Tag.",
  "reviews.imageAlt": "Abendessen-Kreuzfahrt auf dem Nil",

  // About section (home)
  "aboutSection.eyebrow": "ÜBER UNS",
  "aboutSection.title": "Wir zeigen Ihnen Ägypten an einem perfekten Tag",
  "aboutSection.text": "Ein Tag in Ägypten sollte sich wie eine Geschichte anfühlen, nicht wie eine Checkliste. Wir bringen Sie zu den Pyramiden von Gizeh, in die Straßen von Alt-Kairo, ans Meer von Alexandria und auf eine Abendessen-Kreuzfahrt auf dem Nil — mit einem lokalen Guide, der dieses Land so liebt, wie Sie es lieben werden.",
  "aboutSection.point1": "✓ Lokale Guides, die jede Geschichte kennen",
  "aboutSection.point2": "✓ Private Tage, keine vollen Busse",
  "aboutSection.point3": "✓ Nur Anzahlung, Rest am Tag",
  "aboutSection.more": "Mehr über uns →",

  // Blog section (home)
  "blogSection.eyebrow": "AUS UNSEREM BLOG",
  "blogSection.title": "Geschichten aus Ägypten",
  "blogSection.viewAll": "Alle Artikel →",

  // FAQ
  "faq.eyebrow": "FRAGEN?",
  "faq.title": "Häufige Fragen",
  "faq.1.q": "Wie buche ich eine Tour?",
  "faq.1.a": "Füllen Sie das Buchungsformular auf der Tourenseite aus oder schreiben Sie uns per WhatsApp. Wir bestätigen den Tag mit Ihnen und stimmen alle Details ab.",
  "faq.2.q": "Wie bezahle ich?",
  "faq.2.a": "Sie überweisen einen Teil als Anzahlung und zahlen den Rest am Tag der Tour. Eine Online-Zahlung ist nicht nötig.",
  "faq.3.q": "Ist die Tour privat?",
  "faq.3.a": "Ja, unsere Tagestouren sind privat — nur Sie, Ihre Gruppe und Ihr lokaler Guide.",
  "faq.4.q": "Was ist im Preis enthalten?",
  "faq.4.a": "Lokaler Guide, privater Transport und Eintrittskarten sind enthalten. Persönliche Ausgaben und Trinkgelder sind nicht enthalten.",
  "faq.5.q": "Kann ich mein Buchungsdatum ändern?",
  "faq.5.a": "Ja, schreiben Sie uns per WhatsApp und wir verschieben Ihre Buchung auf einen anderen Tag, wenn er verfügbar ist.",

  // Contact section (home)
  "contactSection.eyebrow": "KONTAKT",
  "contactSection.title": "Planen wir Ihren perfekten Tag",
  "contactSection.text": "Fragen zu einer Tour oder Kreuzfahrt? Schreiben Sie uns per WhatsApp und wir bestätigen Ihren Tag Schritt für Schritt.",
  "contactSection.hours": "⏰ Täglich, 9–22 Uhr",
  "contactSection.location": "📍 Kairo, Gizeh und Alexandria",
  "contactSection.contactPage": "Kontaktseite →",

  // Final CTA (currently unused on home, kept translated)
  "finalCta.title": "Bereit für Ihren perfekten Tag?",
  "finalCta.text": "Stöbern Sie in unseren Touren, wählen Sie Ihren Tag in Ägypten und wir bestätigen alles per WhatsApp.",

  // Search overlay
  "search.placeholder": "Touren & Geschichten suchen…",
  "search.close": "Suche schließen",
  "search.tour": "Tour",
  "search.blog": "Blog",
  "search.noResults": "Noch keine Ergebnisse für „{query}“.",
  "search.typeMore": "Mindestens 2 Buchstaben — z. B. „Gizeh“ oder „Nil“.",

  // Tours page
  "tours.eyebrow": "UNSERE TOUREN",
  "tours.title": "Wohin geht es heute?",
  "tours.subtitle": "Tagestouren in Kairo, Gizeh und Alexandria sowie Abendessen-Kreuzfahrten auf dem Nil — privater Guide, Abholung vom Hotel und Bestätigung per WhatsApp.",
  "tours.pickCity": "Wählen Sie unten eine Stadt oder nutzen Sie die Filter für Ihren perfekten Tag.",
  "tours.loadError.title": "Touren konnten nicht geladen werden",
  "tours.loadError.text": "Bitte versuchen Sie es später erneut.",
  "tours.imageAlt": "Nilkreuzfahrt bei Sonnenuntergang",

  // Tours filter
  "filter.giza.text": "Pyramiden & Sphinx",
  "filter.cairo.text": "Alt-Kairo & Zitadelle",
  "filter.alexandria.text": "Meer & Geschichte",
  "filter.cruise.text": "Abendessen auf dem Nil",
  "filter.fayoum.text": "Wasserfälle & Natur",
  "filter.tourCount": "{count} Touren",
  "filter.tourCountOne": "1 Tour",
  "filter.tapToClear": "Tippen zum Zurücksetzen",
  "filter.tapToFilter": "Tippen zum Filtern",
  "filter.destination": "Ziel",
  "filter.allDestinations": "Alle Ziele",
  "filter.duration": "Dauer",
  "filter.any": "Egal",
  "filter.halfDay": "Halber Tag",
  "filter.fullDay": "Ganzer Tag",
  "filter.maxPrice": "Max. Preis: ${price}",
  "filter.showing": "{shown} von {total} Touren",
  "filter.showingIn": "{shown} von {total} Touren in {city}",
  "filter.privateGuidePickup": "Privater Guide • Hotelabholung",
  "filter.noMatch": "Noch keine Touren für diese Filter. Versuchen Sie einen höheren Max.-Preis oder eine andere Stadt.",

  // Tour details
  "tour.backToTours": "← Zurück zu den Touren",
  "tour.notFound": "Tour nicht gefunden",
  "tour.lovedByGuests": "★ {rating} — Von Gästen geliebt",
  "tour.aboutThisTour": "ÜBER DIESE TOUR",
  "tour.included": "Inklusive",
  "tour.excluded": "Nicht inklusive",
  "tour.whatsappToBook": "Per WhatsApp buchen",
  "tour.guideLanguages": "🌍 Guide auf Englisch, Spanisch, Französisch, Russisch & Türkisch",
  "tour.photo": "Foto {n}",

  // Booking form
  "booking.title": "Diese Tour buchen",
  "booking.yourName": "Ihr Name",
  "booking.whatsappNumber": "WhatsApp-Nummer",
  "booking.date": "Datum",
  "booking.guests": "Gäste",
  "booking.send": "Anfrage senden",
  "booking.error": "Ihre Buchung konnte nicht gesendet werden. Bitte versuchen Sie es erneut.",
  "booking.success": "Vielen Dank, {name}! Ihre Buchungsanfrage für {title} am {date} für {guests} Gäste ist eingegangen. Ihr Buchungscode lautet {code} — bewahren Sie ihn auf, um Ihre Reise auf der Seite „Meine Buchung“ zu verfolgen. Wir melden uns per WhatsApp zur Bestätigung.",

  // Review form + list
  "review.title": "Bewertung schreiben",
  "review.namePlaceholder": "Ihr Name, wie in Ihrer Buchung",
  "review.yourRating": "Ihre Bewertung",
  "review.star": "{n} Stern",
  "review.stars": "{n} Sterne",
  "review.commentPlaceholder": "Wie war Ihr Tag?",
  "review.photoOptional": "Ihr Foto (optional)",
  "review.send": "Bewertung senden",
  "review.onlyBooked": "Entschuldigung, nur Gäste, die diese Tour gebucht haben, können eine Bewertung schreiben.",
  "review.uploadError": "Ihr Foto konnte nicht hochgeladen werden: {message}",
  "review.sendError": "Ihre Bewertung konnte nicht gesendet werden: {message}",
  "review.success": "Vielen Dank, {name}! Ihre Bewertung ist eingegangen und wartet auf Freigabe.",
  "review.listTitle": "Bewertungen",
  "review.noneYet": "Noch keine Bewertungen.",

  // Blog page
  "blog.eyebrow": "GESCHICHTEN & REISETIPPS",
  "blog.title": "Unser Blog",
  "blog.subtitle": "Reisegeschichten, Tipps und Essen von unseren Tagen in Kairo, Gizeh, Alexandria und auf dem Nil.",
  "blog.noArticles": "Noch keine Artikel. Fügen Sie Ihren ersten Artikel im Admin-Dashboard hinzu.",
  "blog.searchPlaceholder": "Geschichten suchen…",
  "blog.all": "Alle",
  "blog.noMatch": "Noch keine Artikel für Ihre Suche.",
  "blog.featured": "Empfohlen",
  "blog.latestStory": "NEUESTE GESCHICHTE",
  "blog.readStory": "Geschichte lesen →",
  "blog.backToBlog": "← Zurück zum Blog",
  "blog.readyTitle": "Bereit, diese Geschichte zu erleben?",
  "blog.readyText": "Buchen Sie die Tour hinter diesem Artikel, mit lokalem Guide und Bestätigung per WhatsApp.",
  "blog.bookThisTour": "Diese Tour buchen →",
  "blog.sidebarText": "Private Tagestouren und Abendessen-Kreuzfahrten auf dem Nil mit lokalem Guide.",
  "blog.moreStories": "Weitere Geschichten",

  // About page
  "about.eyebrow": "ÜBER NILE LIFE TRIP",
  "about.title": "Ägypten, wie Einheimische es leben",
  "about.intro": "Nile Life Trip begann mit einer einfachen Idee: Ein Tag in Ägypten sollte sich wie eine Geschichte anfühlen, nicht wie eine Checkliste. Wir bringen Sie zu den Pyramiden von Gizeh, in die Straßen von Alt-Kairo, ans Meer von Alexandria und auf eine Abendessen-Kreuzfahrt auf dem Nil — mit einem lokalen Guide, der dieses Land so liebt, wie Sie es lieben werden.",
  "about.contactUs": "Kontakt",
  "about.howItWorks": "SO FUNKTIONIERT ES",
  "about.fourSteps": "Ihr Tag in vier Schritten",
  "about.step1.title": "Schreiben Sie uns per WhatsApp",
  "about.step1.text": "Nennen Sie uns Ihr Datum, Ihre Gruppengröße und Ihren Wunschtag. Wir antworten täglich von 9 bis 22 Uhr Kairoer Zeit.",
  "about.step2.title": "Alles vorab klären",
  "about.step2.text": "Klarer Preis, privater Guide und Abholung vom Hotel in Kairo oder Gizeh. Zur Bestätigung zahlen Sie nur eine Anzahlung, den Rest am Tag.",
  "about.step3.title": "Ihr Guide empfängt Sie",
  "about.step3.text": "Ein lokaler Guide, der hier geboren ist, empfängt Sie an Ihrem Hotel — keine vollen Busse, keine Eile, Ihr Tag in Ihrem Tempo.",
  "about.step4.title": "Den perfekten Tag erleben",
  "about.step4.text": "Pyramiden, Alt-Kairo, Alexandria oder eine Abendessen-Kreuzfahrt auf dem Nil, mit WhatsApp-Support von der ersten Nachricht bis zum letzten Stopp.",
  "about.photo.nile": "Der Nil",
  "about.photo.cairoDays": "Tage in Kairo",

  // Contact page + form
  "contact.eyebrow": "KONTAKT",
  "contact.title": "Planen wir Ihren perfekten Tag",
  "contact.subtitle": "Fragen zu einer Tour oder Kreuzfahrt? Schreiben Sie uns per WhatsApp und wir bestätigen Ihren Tag Schritt für Schritt.",
  "contact.whatsappTitle": "💬 WhatsApp — am schnellsten",
  "contact.whatsappText": "Chatten Sie mit uns, nennen Sie Datum und Gruppengröße, und wir bestätigen Ihre Tour.",
  "contact.whereTitle": "📍 Wo wir unterwegs sind",
  "contact.whereText": "Tagestouren in Kairo, Gizeh und Alexandria sowie Abendessen-Kreuzfahrten auf dem Nil in Kairo. Abholung von Ihrem Hotel in Kairo oder Gizeh.",
  "contact.whenTitle": "⏰ Wann wir antworten",
  "contact.whenText": "Täglich, 9–22 Uhr (Kairoer Zeit). Per WhatsApp antworten wir meist innerhalb einer Stunde.",
  "contact.browseTours": "Touren ansehen →",
  "contactForm.title": "Nachricht senden",
  "contactForm.name": "Ihr Name",
  "contactForm.whatsapp": "WhatsApp-Nummer",
  "contactForm.message": "Ihre Nachricht — Datum, Gruppengröße, Fragen...",
  "contactForm.send": "Nachricht senden",
  "contactForm.replyNote": "Wir antworten per WhatsApp und E-Mail.",
  "contactForm.error": "Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es per WhatsApp.",
  "contactForm.success": "Vielen Dank, {name}! Ihre Nachricht ist eingegangen. Wir antworten bald.",
  "contactForm.tour.giza": "Tagestour Pyramiden von Gizeh",
  "contactForm.tour.cairo": "Tour durch Alt-Kairo",
  "contactForm.tour.alexandria": "Alexandria Tagestour",
  "contactForm.tour.cruise": "Abendessen-Kreuzfahrt auf dem Nil",
  "contactForm.tour.other": "Etwas anderes",

  // Gallery page
  "galleryPage.title": "Ägypten durch die Augen unserer Gäste",
  "galleryPage.subtitle": "Echte Momente aus Gizeh, Kairo, Alexandria und vom Nil. Tippen Sie auf einen Ort für seine Fotos.",
  "galleryPage.imageAlt": "Hafen von Alexandria",

  // My Booking page
  "myBooking.eyebrow": "MEINE BUCHUNG",
  "myBooking.title": "Ihre Reise, Schritt für Schritt",
  "myBooking.subtitle": "Geben Sie Ihren Buchungscode ODER Ihre WhatsApp-Nummer ein — eines genügt — um Reisedetails, Anzahlung und Restbetrag zu sehen.",
  "myBooking.code": "Buchungscode",
  "myBooking.or": "— ODER —",
  "myBooking.whatsapp": "WhatsApp-Nummer",
  "myBooking.searching": "Suche läuft…",
  "myBooking.show": "Buchung anzeigen",
  "myBooking.enterOne": "Geben Sie Ihren Buchungscode oder Ihre WhatsApp-Nummer ein — eines genügt.",
  "myBooking.notFound": "Wir konnten keine Buchung mit diesem Code oder dieser Nummer finden. Prüfen Sie die Eingabe und versuchen Sie es erneut, oder schreiben Sie uns per WhatsApp.",
  "myBooking.guests": "{count} Gäste",
  "myBooking.codeLabel": "Code",
  "myBooking.total": "Gesamt",
  "myBooking.depositPaid": "Anzahlung gezahlt",
  "myBooking.leftToPay": "Restbetrag",
  "myBooking.carComing": "🚗 Ihr Auto ist losgefahren und kommt zu Ihnen. Bitte seien Sie am Abholpunkt Ihres Hotels bereit.",
  "myBooking.status.pending": "⏳ Wartet auf Bestätigung",
  "myBooking.status.confirmed": "✅ Bestätigt",
  "myBooking.status.car_on_way": "🚗 Ihr Auto ist unterwegs",
  "myBooking.status.completed": "🎉 Reise abgeschlossen",
  "myBooking.status.cancelled": "❌ Storniert",

  // 404
  "notFound.title": "Seite nicht gefunden",
  "notFound.text": "Entschuldigung, diese Seite existiert nicht.",
  "notFound.backHome": "Zurück zur Startseite",
  // Metadata (SEO titles/descriptions)
  "meta.home.title": "Nile Life Trip | Tagestouren, Halbtagestouren & Nil-Abendkreuzfahrten",
  "meta.home.description": "Private Tages- und Halbtagestouren in Kairo, Gizeh, Alexandria und Fayyum sowie Abendessen-Kreuzfahrten auf dem Nil. Lokaler Guide, Hotelabholung und Bestätigung per WhatsApp.",
  "meta.tours.title": "Tagestouren, Halbtagestouren & Nilkreuzfahrten",
  "meta.tours.description": "Private Tages- und Halbtagestouren in Kairo, Gizeh, Alexandria und Fayyum sowie Abendessen-Kreuzfahrten auf dem Nil entdecken. Hotelabholung und Bestätigung per WhatsApp.",
  "meta.blog.title": "Blog | Nile Life Trip",
  "meta.blog.description": "Reisegeschichten aus Ägypten: Gizeh, Kairo, Alexandria und der Nil.",
  "meta.about.title": "Über uns",
  "meta.about.description": "Nile Life Trip ist spezialisiert auf private Tages- und Halbtagestouren sowie Abendessen-Kreuzfahrten auf dem Nil in Kairo, Gizeh, Alexandria und Fayyum.",
  "meta.contact.title": "Kontakt",
  "meta.contact.description": "Schreiben Sie Nile Life Trip per WhatsApp und planen Sie Ihre private Tagestour in Kairo, Gizeh, Alexandria oder Fayyum oder Ihre Abendessen-Kreuzfahrt auf dem Nil.",
  "meta.gallery.title": "Galerie | Nile Life Trip",
  "meta.gallery.description": "Fotos von unseren Tagestouren in Gizeh, Kairo und Alexandria sowie von Abendessen-Kreuzfahrten auf dem Nil.",
  "meta.tourNotFound.title": "Tour nicht gefunden | Nile Life Trip",
  "meta.tourNotFound.description": "Diese Tour existiert nicht.",
  "common.readTime": "{n} Min. Lesezeit",
};

export const dictionaries: Record<Locale, Dictionary> = { en, es, fr, ru, tr, de };

// Translate a key, falling back to English, then to the key itself.
// Supports {placeholder} interpolation.
export function t(
  locale: Locale,
  key: string,
  vars?: Record<string, string | number>
): string {
  let text = dictionaries[locale]?.[key] ?? en[key] ?? key;
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }
  return text;
}

// Known hero slide titles/subtitles stored in Supabase (English) mapped to
// their localized UI equivalents, so each localized home hero reads fully in
// its language even before hero content is translated in the database.
// Unknown slide text falls back to the stored English.
const HERO_SLIDE_TEXT_ES: Record<string, string> = {
  "See Egypt in One Perfect Day": es["hero.fallback1.title"],
  "Private day tours and Nile dinner cruises, with a local guide and WhatsApp confirmation.":
    es["hero.fallback1.subtitle"],
  "Nile Dinner Cruise": es["hero.fallback3.title"],
  "Dinner, music and Cairo lights reflecting on the Nile.":
    "Cena, música y las luces de El Cairo reflejándose en el Nilo.",
  "Alexandria Day Tour": es["hero.fallback4.title"],
  "Qaitbay Citadel, the Corniche and the Mediterranean breeze.":
    "Ciudadela de Qaitbay, la Corniche y la brisa del Mediterráneo.",
  "Old Cairo on Foot": "El Cairo antiguo a pie",
  "Khan el-Khalili, historic mosques and streets full of stories.":
    "Khan el-Khalili, mezquitas históricas y calles llenas de historias.",
  "Giza Pyramids Day Tour": es["hero.fallback2.title"],
  "Pyramids, Sphinx and the Valley Temple with a local guide.":
    es["hero.fallback2.subtitle"],
};

const HERO_SLIDE_TEXT_FR: Record<string, string> = {
  "See Egypt in One Perfect Day": fr["hero.fallback1.title"],
  "Private day tours and Nile dinner cruises, with a local guide and WhatsApp confirmation.":
    fr["hero.fallback1.subtitle"],
  "Nile Dinner Cruise": fr["hero.fallback3.title"],
  "Dinner, music and Cairo lights reflecting on the Nile.":
    "Dîner, musique et les lumières du Caire se reflétant sur le Nil.",
  "Alexandria Day Tour": fr["hero.fallback4.title"],
  "Qaitbay Citadel, the Corniche and the Mediterranean breeze.":
    "Citadelle de Qaïtbaï, la Corniche et la brise de la Méditerranée.",
  "Old Cairo on Foot": "Le Vieux Caire à pied",
  "Khan el-Khalili, historic mosques and streets full of stories.":
    "Khan el-Khalili, mosquées historiques et rues pleines d’histoires.",
  "Giza Pyramids Day Tour": fr["hero.fallback2.title"],
  "Pyramids, Sphinx and the Valley Temple with a local guide.":
    fr["hero.fallback2.subtitle"],
};

const HERO_SLIDE_TEXT_RU: Record<string, string> = {
  "See Egypt in One Perfect Day": ru["hero.fallback1.title"],
  "Private day tours and Nile dinner cruises, with a local guide and WhatsApp confirmation.":
    ru["hero.fallback1.subtitle"],
  "Nile Dinner Cruise": ru["hero.fallback3.title"],
  "Dinner, music and Cairo lights reflecting on the Nile.":
    "Ужин, музыка и огни Каира, отражающиеся в Ниле.",
  "Alexandria Day Tour": ru["hero.fallback4.title"],
  "Qaitbay Citadel, the Corniche and the Mediterranean breeze.":
    "Крепость Кайт-Бей, набережная Корниш и средиземноморский бриз.",
  "Old Cairo on Foot": "Старый Каир пешком",
  "Khan el-Khalili, historic mosques and streets full of stories.":
    "Хан эль-Халили, исторические мечети и улицы, полные историй.",
  "Giza Pyramids Day Tour": ru["hero.fallback2.title"],
  "Pyramids, Sphinx and the Valley Temple with a local guide.":
    ru["hero.fallback2.subtitle"],
};

const HERO_SLIDE_TEXT_TR: Record<string, string> = {
  "See Egypt in One Perfect Day": tr["hero.fallback1.title"],
  "Private day tours and Nile dinner cruises, with a local guide and WhatsApp confirmation.":
    tr["hero.fallback1.subtitle"],
  "Nile Dinner Cruise": tr["hero.fallback3.title"],
  "Dinner, music and Cairo lights reflecting on the Nile.":
    "Akşam yemeği, müzik ve Nil'e yansıyan Kahire ışıkları.",
  "Alexandria Day Tour": tr["hero.fallback4.title"],
  "Qaitbay Citadel, the Corniche and the Mediterranean breeze.":
    "Kayıtbay Kalesi, Corniche ve Akdeniz esintisi.",
  "Old Cairo on Foot": "Yürüyerek Eski Kahire",
  "Khan el-Khalili, historic mosques and streets full of stories.":
    "Han el-Halili, tarihi camiler ve hikâyelerle dolu sokaklar.",
  "Giza Pyramids Day Tour": tr["hero.fallback2.title"],
  "Pyramids, Sphinx and the Valley Temple with a local guide.":
    tr["hero.fallback2.subtitle"],
};

const HERO_SLIDE_TEXT_DE: Record<string, string> = {
  "See Egypt in One Perfect Day": de["hero.fallback1.title"],
  "Private day tours and Nile dinner cruises, with a local guide and WhatsApp confirmation.":
    de["hero.fallback1.subtitle"],
  "Nile Dinner Cruise": de["hero.fallback3.title"],
  "Dinner, music and Cairo lights reflecting on the Nile.":
    "Abendessen, Musik und die Lichter Kairos, die sich im Nil spiegeln.",
  "Alexandria Day Tour": de["hero.fallback4.title"],
  "Qaitbay Citadel, the Corniche and the Mediterranean breeze.":
    "Qaitbay-Zitadelle, die Corniche und die Meeresbrise des Mittelmeers.",
  "Old Cairo on Foot": "Alt-Kairo zu Fuß",
  "Khan el-Khalili, historic mosques and streets full of stories.":
    "Khan el-Khalili, historische Moscheen und Straßen voller Geschichten.",
  "Giza Pyramids Day Tour": de["hero.fallback2.title"],
  "Pyramids, Sphinx and the Valley Temple with a local guide.":
    de["hero.fallback2.subtitle"],
};

export function heroSlideText(locale: Locale, text: string | null): string | null {
  if (!text || locale === "en") return text;
  if (locale === "es") return HERO_SLIDE_TEXT_ES[text] ?? text;
  if (locale === "fr") return HERO_SLIDE_TEXT_FR[text] ?? text;
  if (locale === "ru") return HERO_SLIDE_TEXT_RU[text] ?? text;
  if (locale === "tr") return HERO_SLIDE_TEXT_TR[text] ?? text;
  if (locale === "de") return HERO_SLIDE_TEXT_DE[text] ?? text;
  return text;
}

// "5 min read" stored in DB -> localized. Unknown formats pass through.
export function readTime(locale: Locale, value: string | null | undefined): string {
  if (!value) return "";
  const m = value.match(/(\d+)/);
  if (!m) return value;
  return t(locale, "common.readTime", { n: m[1] });
}

const CATEGORY_NAMES: Record<string, Partial<Record<Locale, string>>> = {
  Giza: { es: "Guiza", fr: "Guizeh", ru: "Гиза", tr: "Giza", de: "Gizeh" },
  Cairo: { es: "El Cairo", fr: "Le Caire", ru: "Каир", tr: "Kahire", de: "Kairo" },
  Alexandria: { es: "Alejandría", fr: "Alexandrie", ru: "Александрия", tr: "İskenderiye", de: "Alexandria" },
  "Nile Cruise": { es: "Crucero por el Nilo", fr: "Croisière sur le Nil", ru: "Круиз по Нилу", tr: "Nil turu", de: "Nilkreuzfahrt" },
  Fayoum: { es: "Fayún", fr: "Fayoum", ru: "Файюм", tr: "Fayyum", de: "Fayyum" },
  "Dinner Cruise": { es: "Crucero con cena", fr: "Croisière-dîner", ru: "Ужин-круиз", tr: "Akşam yemekli Nil turu", de: "Abendessen-Kreuzfahrt" },
  Tips: { es: "Consejos", fr: "Conseils", ru: "Советы", tr: "İpuçları", de: "Tipps" },
  Food: { es: "Comida", fr: "Gastronomie", ru: "Кухня", tr: "Yemek", de: "Essen" },
};

export function categoryName(locale: Locale, name: string): string {
  return CATEGORY_NAMES[name]?.[locale] ?? name;
}

export function formatDate(locale: Locale, iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(locale === "es" ? "es-ES" : locale === "fr" ? "fr-FR" : locale === "ru" ? "ru-RU" : locale === "tr" ? "tr-TR" : locale === "de" ? "de-DE" : "en-GB", {
    day: "numeric", month: "short", year: "numeric",
  });
}
