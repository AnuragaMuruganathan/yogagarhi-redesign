export const contact = {
  phone: "+91 78953 50563",
  phoneHref: "tel:+917895350563",
  email: "yogagarhi@gmail.com",
  whatsapp: "917895350563",
  bali: "Ds Madangan Kaja, Desa Petak, Gianyar, Bali 80515, Indonesia",
  baliMap: "https://maps.app.goo.gl/VSRyCTgeJJBCBPrU7",
  rishikesh: "Tapovan, Badrinath Road, Rishikesh, Uttarakhand 249192, India",
  rishikeshMap: "https://www.google.com/maps/search/?api=1&query=Tapovan+Badrinath+Road+Rishikesh",
  instagram: "https://instagram.com/yogagarhi",
  facebook: "https://facebook.com/yogagarhi",
  youtube: "https://youtube.com/@yogagarhi",
  google: "https://maps.app.goo.gl/VSRyCTgeJJBCBPrU7",
};

export const wa = (text: string) => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { id: "about", label: "About" },
  { id: "courses", label: "Courses" },
  { id: "campuses", label: "Campuses" },
  { id: "retreats", label: "Retreats" },
  { id: "teachers", label: "Teachers" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

export const heroSlides = [
  { name: "hero-yoga-bali", alt: "Yogagarhi students seated in namaste on the jungle deck in Bali", pos: "50% 60%" },
  { name: "water-temple", alt: "Students receiving the Melukat water blessing at Tirta Empul", pos: "50% 50%" },
  { name: "balinese-dance-new", alt: "Students with Balinese dancers at a temple ceremony", pos: "50% 40%" },
];

export const courses = [
  {
    hours: "100",
    title: "100 hour YTTC",
    days: "12 days",
    level: "Beginner",
    text: "Deepen your practice before a full teacher training.",
    price: "$599",
    img: "course-100hr-new",
    pos: "50% 35%",
  },
  {
    hours: "200",
    title: "200 hour YTTC",
    days: "24 days",
    level: "Beginner to intermediate",
    text: "Teach yoga internationally with Yoga Alliance RYT 200.",
    price: "$999",
    img: "course-200hr-new",
    pos: "50% 25%",
    popular: true,
  },
  {
    hours: "300",
    title: "300 hour YTTC",
    days: "28 days",
    level: "Intermediate to advanced",
    text: "Refine your teaching skills and the depth of your practice.",
    price: "$2,499",
    img: "course-300hr-v2",
    pos: "50% 50%",
  },
];

export const campuses = [
  {
    id: "bali",
    name: "Bali",
    region: "Ubud, Indonesia",
    text: "A jungle ashram among rice terraces and sacred spring temples.",
    offer: "100, 200 & 300 hour YTTC and retreats",
    img: "ready-to-begin-bg",
    pos: "50% 80%",
  },
  {
    id: "rishikesh",
    name: "Rishikesh",
    region: "Tapovan, India",
    text: "Train by the Ganges in the Himalayan birthplace of yoga.",
    offer: "100, 200 & 300 hour YTTC and retreats",
    img: "yoga-river",
    pos: "38% 45%",
  },
  {
    id: "varkala",
    name: "Varkala",
    region: "Kerala, India",
    text: "Red cliffs over the Arabian Sea, in the home of Ayurveda.",
    offer: "100, 200 & 300 hour YTTC and retreats",
    img: "varkala-beach",
    pos: "60% 50%",
  },
];

export const stages = {
  before: {
    label: "Before you join",
    title: "Preparation, free and online",
    imgs: [
      { name: "pre-yttc-online", alt: "Online preparation session with a Yogagarhi teacher", pos: "50% 40%" },
      { name: "small-group-work", alt: "Teacher adjusting a student in a small group class", pos: "50% 40%" },
    ],
    items: [
      { t: "Free Pre-TTC programme", d: "Asana foundations, Sanskrit basics and pranayama, weeks before day one." },
      { t: "Test your readiness", d: "Know you are ready before you commit to the training." },
      { t: "Visa & travel guidance", d: "Visas, airport pick-up and packing, step by step." },
      { t: "Direct teacher access", d: "Talk injuries and intentions with your lead teacher before arrival." },
    ],
  },
  after: {
    label: "After graduation",
    title: "Your teacher stays for a year",
    imgs: [
      { name: "yoga-alliance-graduates", alt: "Graduates holding Yoga Alliance certificates over a flower carpet", pos: "50% 40%" },
      { name: "post-support-3", alt: "Yogagarhi alumni together in the Bali garden", pos: "50% 50%" },
    ],
    items: [
      { t: "1-year mentorship", d: "Monthly live sessions and feedback on the classes you teach." },
      { t: "Lifetime re-attendance", d: "Return to any 200 hour batch in Bali, tuition-free." },
      { t: "Assistant teacher programme", d: "Top graduates come back to assist senior faculty." },
      { t: "35+ sequence book", d: "Ready-to-teach Hatha, Vinyasa and gentle flow classes." },
    ],
  },
} as const;

export const method = [
  { t: "Multi-style & Ayurveda", d: "Vinyasa, Hatha, Ashtanga and Iyengar on an Ayurvedic foundation.", img: "himalayan-lineage", pos: "50% 45%" },
  { t: "Shiv-Shakti Method", d: "Our signature approach turns yogic theory into practical wisdom." },
  { t: "Small groups of 8–10", d: "Personal guidance and adjustments. Never lost in the crowd.", img: "warrior-sequence", pos: "50% 62%" },
  { t: "Real tradition, taught clearly", d: "Yoga Sutras, Hatha Yoga Pradipika and Bhagavad Gita in clear English." },
  { t: "Philosophy-driven", d: "Rituals, meditation and satsang woven into daily practice.", img: "group-class", pos: "50% 40%" },
  { t: "Career & studio mentoring", d: "Workshops, private clients, teaching abroad and Yoga Alliance registration." },
];

export const teachers = [
  { name: "Chanda Ji", role: "Co-founder, Hatha & Bhakti", img: "chanda-ji-hd", pos: "50% 45%" },
  { name: "Rahul Ji", role: "Vinyasa & methodology", img: "rahul-ji-hd", pos: "50% 30%" },
  { name: "Rohit Ji", role: "Hatha & pranayama", img: "rohit-ji-hd", pos: "50% 35%" },
  { name: "Abhishek Ji", role: "Alignment & safe practice", img: "abhishek-ji-hd", pos: "50% 40%" },
  { name: "Ankit Ji", role: "Ashtanga flow", img: "ankit-ji-hd", pos: "50% 30%" },
];

export const doshas = [
  {
    id: "vata",
    name: "Vata",
    element: "Air & ether",
    traits: ["Creative", "Energetic", "Quick-minded"],
    practice: "Grounding, slow-paced practices",
    img: "meditation-practice",
    pos: "50% 45%",
  },
  {
    id: "pitta",
    name: "Pitta",
    element: "Fire & water",
    traits: ["Focused", "Driven", "Passionate"],
    practice: "Cooling, moderate-intensity flows",
    img: "gallery-6-new",
    pos: "50% 50%",
  },
  {
    id: "kapha",
    name: "Kapha",
    element: "Earth & water",
    traits: ["Steady", "Nurturing", "Patient"],
    practice: "Invigorating, dynamic sequences",
    img: "community-beach",
    pos: "50% 40%",
  },
];

export const retreats = [
  { id: "3", label: "3 days", stay: "3 days / 2 nights", price: "$299", text: "A short reset in Ubud with daily Hatha & Vinyasa flow." },
  { id: "7", label: "7 days", stay: "7 days / 6 nights", price: "$650", text: "Daily yoga, Balinese massage, sound healing and a Melukat water blessing." },
  { id: "14", label: "14 days", stay: "14 days / 13 nights", price: "$1,250", text: "A deep Ubud immersion in practice, healing and plant-based living." },
];

export const retreatTiles = [
  { t: "Daily Balinese massage", img: "balinese-massage", pos: "50% 50%", area: "a" },
  { t: "Sound healing", img: "workshop-sound-healing-update", pos: "50% 50%", area: "b" },
  { t: "Ahimsa plant-based dining", img: "ayurvedic-meals", pos: "50% 50%", area: "c" },
  { t: "Pool campus in Ubud", img: "pool-villa", pos: "50% 60%", area: "d" },
  { t: "Sattvic breakfast", img: "sattvic-breakfast-new", pos: "50% 55%", area: "e" },
];

export const reviews = [
  { n: "Gurpreet Kaur Dhou", c: "Canada", t: "Truly authentic and deeply rooted in the real essence of yoga. I felt seen and supported as a person, not just another number in a group." },
  { n: "Ilksen Doğan", c: "Turkey", t: "Sachin is one of the most knowledgeable yoga teachers I have been taught by. Patient and encouraging, even with an absolute beginner." },
  { n: "Aleksandra Dyachenko", c: "Russia", t: "I completed my 200 hour training in Bali and it was truly magical. The knowledge was deep and authentic. The teachers are real mentors." },
  { n: "Amy Letourneau", c: "Canada", t: "He explains things in a digestible way while blowing your mind. This training gave me the confidence to teach in multiple countries." },
  { n: "Lisa Beltman", c: "Germany", t: "Calm, friendly and welcoming energy. His classes are structured so that you find yourself doing more than you thought you could." },
  { n: "Nicole Drake", c: "Australia", t: "My practice developed beyond what I believed I could achieve. Sanskrit, history and tradition were woven into every class." },
];

export const gallery = [
  { name: "gallery-7", alt: "Morning practice in the open-air shala", area: "a", pos: "50% 50%" },
  { name: "gallery-3-new", alt: "Students in white with marigold garlands", area: "b", pos: "50% 30%" },
  { name: "gallery-6-new", alt: "Jungle stream and stone steps near the ashram", area: "c", pos: "50% 50%" },
  { name: "rice-field-trek", alt: "Rice terraces on the campus trek", area: "d", pos: "50% 50%" },
  { name: "gallery-5-latest", alt: "Resting in a hammock at the ashram", area: "e", pos: "50% 60%" },
  { name: "activity-waterfall-new", alt: "Waterfall excursion with the group", area: "f", pos: "50% 50%" },
  { name: "gallery-8", alt: "Hands-on alignment in class", area: "g", pos: "50% 40%" },
  { name: "post-support-1", alt: "Alumni group in the Rishikesh hall", area: "h", pos: "50% 45%" },
];

export const faqs = [
  { q: "Is the training suitable for beginners?", a: "Yes. Sincere beginners are welcome. Groups of 8–10 let senior teachers modify poses and guide you personally." },
  { q: "What certification will I receive?", a: "An internationally recognised Yoga Alliance RYT 200 certificate, so you can register as an RYT and teach worldwide." },
  { q: "What visa do I need for Bali?", a: "Most students use the 30-day Visa on Arrival or a B211A visitor visa. We send full guidance once you enrol." },
  { q: "Is Bali safe for solo women travellers?", a: "Yes. Ubud is known for its welcoming culture, and shared rooms are same-gender only." },
  { q: "Are meals included?", a: "Residential packages include three sattvic vegetarian and vegan meals a day, prepared on Ayurvedic principles." },
  { q: "How do I reach the school from the airport?", a: "We arrange complimentary pick-up from Denpasar airport (DPS) on your check-in date." },
];
