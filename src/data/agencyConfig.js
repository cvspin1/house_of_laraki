/* HOUSE OF LARAKI — location de voitures, Casablanca. Edit only this file for content.
   ⚠ prices, fees, deposit, age/licence, fuel/gearbox/seats = PLACEHOLDERS, confirm with the client. */
window.AGENCY_CONFIG = {
  name: "House of Laraki",
  logo: "assets/logo.webp",
  whatsapp: "212688611594",
  whatsappDisplay: "06 88 61 15 94",
  instagram: "https://www.instagram.com/house_of_laraki/",
  currency: "MAD",
  defaultLang: "fr",
  languages: ["fr", "en", "ar"],
  locations: [
    { id: "city", fr: "Casablanca — Livraison ou agence", en: "Casablanca — Delivery or agency", ar: "الدار البيضاء — التوصيل أو الوكالة", fee: 0 },
    { id: "airport", fr: "Aéroport Mohammed V", en: "Mohammed V Airport", ar: "مطار محمد الخامس", fee: 150 },
    { id: "other", fr: "Autre ville du Maroc (sur devis)", en: "Other city in Morocco (quote)", ar: "مدينة أخرى بالمغرب (حسب الطلب)", fee: 0, quote: true }
  ],
  rules: { minAge: 21, licenseYears: 2, deposit: 5000, mileage: { fr: "250 km/jour", en: "250 km/day", ar: "250 كم/اليوم" } },
  // category: premium | city | suv | utility
  cars: [
    { id: "a3", name: "Audi A3", category: "premium", image: "assets/cars/audi-a3.webp", price: 900, transmission: "auto", fuel: "petrol", seats: 5, available: true },
    { id: "kardian", name: "Renault Kardian", category: "suv", image: "assets/cars/renault-kardian.webp", price: 500, transmission: "auto", fuel: "petrol", seats: 5, available: true },
    { id: "stepway", name: "Dacia Sandero Stepway", category: "suv", image: "assets/cars/dacia-sandero-stepway.webp", price: 400, transmission: "manual", fuel: "diesel", seats: 5, available: true },
    { id: "p208", name: "Peugeot 208 — Noir", category: "city", image: "assets/cars/peugeot-208.webp", price: 450, transmission: "auto", fuel: "petrol", seats: 5, available: true },
    { id: "clio5", name: "Renault Clio 5", category: "city", image: "assets/cars/renault-clio-5.webp", price: 350, transmission: "manual", fuel: "diesel", seats: 5, available: true },
    { id: "express", name: "Renault Express", category: "utility", image: "assets/cars/renault-express.webp", price: 400, transmission: "manual", fuel: "diesel", seats: 3, available: true }
  ],
  map: {
    url: "https://www.google.com/maps/place/HOUSE+OF+LARAKI+%E2%80%93+Location+voiture+Casablanca/@33.5963322,-7.6914634,13z/data=!4m10!1m2!2m1!1slocation+de+voiture!3m6!1s0xda7d3baa070cd87:0xb81c4b7ff4ca79f4!8m2!3d33.5898681!4d-7.6141446!16s%2Fg%2F11nc7n7cgd",
    directions: "https://www.google.com/maps/dir/?api=1&destination=33.5898681,-7.6141446"
  },
  supabase: { enabled: false, url: "", anonKey: "", table: "leads" }
};
