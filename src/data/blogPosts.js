/** Publish dates from the git commits that added each article (YYYY-MM-DD). */
const blogPosts = [
  {
    path: '/blog/websites-and-ai-for-jamaican-law-firms-attorneys',
    datePublished: '2027-01-02',
    cardTitle:
      'Websites and AI for Jamaican Law Firms and Attorneys: Faster Client Intake, Qualified Consultation Bookings',
    cardExcerpt:
      'Client intake by unorganised WhatsApp voice notes and lost email attachments wastes hours of valuable billable legal time. Here is how a modern law firm website, secure WhatsApp intake automations and automated consultation booking help Jamaican attorneys, conveyancers and law firms qualify prospects and streamline new case onboarding.',
    image: '/websites-and-ai-for-jamaican-law-firms-attorneys.webp',
    imageAlt:
      'Professional Jamaican attorney in a modern Kingston law office holding a tablet with client intake records, with law books and warm mahogany accents in the background.',
    ctaLabel: 'Read the law firms & attorneys guide',
  },
  {
    path: '/blog/websites-and-ai-for-jamaican-churches-community-organizations',
    datePublished: '2027-01-02',
    cardTitle:
      'Websites and AI for Jamaican Churches and Community Organizations: Seamless Online Giving, Streamlined Member Engagement',
    cardExcerpt:
      'Churches and non-profit community organisations across Jamaica connect local congregations with strong diaspora support in the US, UK and Canada. Here is how an engaging ministry website, secure online giving for tithes and offerings, and automated WhatsApp prayer and announcement broadcasts strengthen member care and mission funding.',
    image: '/websites-and-ai-for-jamaican-churches-community-organizations.webp',
    imageAlt:
      'Jamaican church pastor and ministry leader in a bright Kingston sanctuary holding a tablet reviewing livestream engagement and digital tithes alongside church members.',
    ctaLabel: 'Read the churches & community organizations guide',
  },
  {
    path: '/blog/google-business-profile-and-local-seo-in-jamaica',
    datePublished: '2027-01-02',
    cardTitle:
      'Google Business Profile and Local SEO in Jamaica: Rank on Google Maps, Win More High-Intent Customers',
    cardExcerpt:
      'When customers search Google for "hardware store near me", "emergency plumber Kingston" or "dental clinic Half-Way Tree", businesses with optimized Google Business Profiles win the call. Here is how Jamaican businesses can claim, verify and optimize their Google profile, rank in the Google Maps 3-Pack, and turn local search traffic into paying customers.',
    image: '/google-business-profile-and-local-seo-in-jamaica.webp',
    imageAlt:
      'Confident Jamaican retail business owner in a vibrant Kingston storefront checking Google Maps local ranking and customer reviews on a smartphone and tablet.',
    ctaLabel: 'Read the Google Business Profile & local SEO guide',
  },
  {
    path: '/blog/websites-and-ai-for-jamaican-cleaning-services',
    datePublished: '2027-01-01',
    cardTitle:
      'Websites and AI for Jamaican Cleaning Services: More Recurring Contracts, Faster WhatsApp Quotes',
    cardExcerpt:
      'When your crew is busy cleaning on site, you cannot stop to calculate square footage or answer repetitive WhatsApp messages. Here is how a cleaning service website, a WhatsApp AI chatbot and simple automations help Jamaican cleaning companies win more corporate contracts and secure recurring bookings.',
    image: '/websites-and-ai-for-jamaican-cleaning-services.webp',
    imageAlt:
      'Smiling Jamaican cleaning service business owner standing in a modern Kingston office with a tablet and smartphone showing customer bookings and WhatsApp quotes.',
    ctaLabel: 'Read the cleaning services guide',
  },
  {
    path: '/blog/websites-and-ai-for-jamaican-daycares-preschools',
    datePublished: '2027-01-01',
    cardTitle:
      'Websites and AI for Jamaican Daycares and Preschools: Faster Enrolment Enquiries, Smoother Parent Communication',
    cardExcerpt:
      'Constant phone calls during circle time and nap time disrupt teaching and early childhood care. Here is how an informative school website, a WhatsApp AI assistant and light automations help Jamaican daycares and preschools manage term enrolments, book campus tours and streamline parent communication.',
    image: '/websites-and-ai-for-jamaican-daycares-preschools.webp',
    imageAlt:
      'Smiling Jamaican preschool director and teacher holding a tablet in a bright Kingston classroom with educational toys and colorful learning spaces.',
    ctaLabel: 'Read the daycares & preschools guide',
  },
  {
    path: '/blog/websites-and-ai-for-jamaican-vets-pet-groomers',
    datePublished: '2027-01-01',
    cardTitle:
      'Websites and AI for Jamaican Veterinarians and Pet Groomers: More Booked Appointments, Faster Emergency Triage',
    cardExcerpt:
      'You cannot safely answer phones while performing surgery, handling treatments, or bathing anxious pets. Here is how a clinic website, a WhatsApp AI chatbot and automated health reminders help Jamaican veterinarians and pet groomers book more appointments, triage emergencies and eliminate front-desk chaos.',
    image: '/websites-and-ai-for-jamaican-vets-pet-groomers.webp',
    imageAlt:
      'Smiling Jamaican veterinarian in green scrubs gently examining a golden retriever in a modern Kingston clinic with an appointment tablet on the counter.',
    ctaLabel: 'Read the vets & pet groomers guide',
  },
  {
    path: '/blog/kingston-delivery-bike-crackdown-direct-ordering',
    datePublished: '2027-01-01',
    cardTitle:
      "Jamaica's 2027 Delivery Bike Crackdown: What Kingston Restaurants and Retailers Must Do to Protect Orders",
    cardExcerpt:
      'With police ramping up motorcycle noise and compliance checks in 2027, delivery fleets face serious disruption. Here is how Kingston food and retail businesses can protect margins, reduce reliance on third-party couriers, and drive direct customer orders via websites and WhatsApp automations.',
    image: '/kingston-delivery-bike-crackdown-direct-ordering.webp',
    imageAlt:
      'Professional Jamaican restaurant and retail business owner at an order dispatch counter in Kingston, checking direct online orders on a tablet next to packaged delivery bags and a smartphone showing WhatsApp order notifications.',
    ctaLabel: 'Read the Kingston delivery & direct ordering guide',
  },
  {
    path: '/blog/crm-digital-tools-jamaican-msmes',
    datePublished: '2026-12-31',
    cardTitle:
      'Why Over 100 Jamaican MSMEs Just Adopted CRMs and Digital Tools — And What Kingston Businesses Should Do Next',
    cardExcerpt:
      'According to new JIS and JBDC data, customer relationship management (CRM) and automated scheduling led recent digital adoption among Jamaican small businesses. Here is how Kingston entrepreneurs can capture leads, automate WhatsApp follow-ups, and manage customers without complex software.',
    image: '/crm-digital-tools-jamaican-msmes.webp',
    imageAlt:
      'Smiling Jamaican small business owner reviewing customer bookings and WhatsApp leads on a tablet at a modern Kingston office desk overlooking the city, with a smartphone and laptop nearby.',
    ctaLabel: 'Read the Jamaican MSME CRM & digital tools guide',
  },
  {
    path: '/blog/websites-and-ai-for-jamaican-bakeries-cafes',
    datePublished: '2026-12-31',
    cardTitle:
      'Websites and AI for Jamaican Bakeries and Cafes: More Custom Cake Orders, Faster Daily Pickups',
    cardExcerpt:
      'Baking fresh bread and decorating celebration cakes leaves no time to answer repetitive WhatsApp messages about flavours, prices and pickup times. Here is how a bakery website, a WhatsApp AI chatbot and simple automations help Jamaican bakeries and cafes boost orders and streamline daily pickups.',
    image: '/websites-and-ai-for-jamaican-bakeries-cafes.webp',
    imageAlt:
      'Smiling Jamaican bakery and cafe owner behind a pastry display counter with Jamaican patties and an elegant celebration cake, holding a phone with a WhatsApp order next to a bakery website tablet.',
    ctaLabel: 'Read the bakeries & cafes guide',
  },
  {
    path: '/blog/websites-and-ai-for-jamaican-pharmacies',
    datePublished: '2026-12-31',
    cardTitle:
      'Websites and AI for Jamaican Pharmacies: Faster Prescription Refills, Fewer Front-Desk Delays',
    cardExcerpt:
      'Pharmacists and technicians spend hours answering phone calls asking if prescriptions are ready or if items are in stock. Here is how a pharmacy website, a WhatsApp AI refill assistant and simple automations help Jamaican community pharmacies serve patients faster and reduce dispensary counter queues.',
    image: '/websites-and-ai-for-jamaican-pharmacies.webp',
    imageAlt:
      'Smiling Jamaican pharmacist in a clean dispensary counter holding a phone showing a prescription refill notification next to a digital pharmacy portal tablet.',
    ctaLabel: 'Read the pharmacy guide',
  },
  {
    path: '/blog/websites-and-ai-for-jamaican-photographers-videographers',
    datePublished: '2026-12-31',
    cardTitle:
      'Websites and AI for Jamaican Photographers and Videographers: More Booked Shoots, Faster Client Deliveries',
    cardExcerpt:
      'Stop letting shoot enquiries slip away while you are on set or editing late into the night. Here is how a portfolio website, an AI WhatsApp booking assistant and automated workflows help Jamaican photographers and videographers lock in deposits and deliver galleries faster.',
    image: '/websites-and-ai-for-jamaican-photographers-videographers.webp',
    imageAlt:
      'Smiling Jamaican photographer and videographer in a Kingston creative studio with camera and lighting gear, holding a phone showing a shoot booking next to a laptop displaying a portfolio gallery.',
    ctaLabel: 'Read the photographers & videographers guide',
  },
  {
    path: '/blog/fix-your-systems-before-ai-kingston',
    datePublished: '2026-12-30',
    cardTitle:
      "JBDC Told Kingston Businesses to Fix Their Systems Before Automating: Here's Where to Start",
    cardExcerpt:
      'At JBDC’s Grow Your Business Conference 2026, AI specialists reminded local MSMEs that software cannot fix a messy process. Here is how Kingston businesses can organize enquiries, WhatsApp replies and follow-ups before automating — with clear human handoffs.',
    image: '/fix-your-systems-before-ai-kingston.webp',
    imageAlt:
      'Smiling Jamaican small business owner at a sunlit Kingston office desk with the Blue Mountains outside the window, sketching a workflow diagram beside a laptop showing a clean website and spreadsheet dashboard and a smartphone with a WhatsApp business chat.',
    ctaLabel: 'Read the Kingston AI & systems guide',
  },
  {
    path: '/blog/websites-and-ai-for-jamaican-courier-barrel-shipping',
    datePublished: '2026-12-30',
    cardTitle:
      'Websites and AI for Jamaican Courier and Barrel Shipping Services: Faster Package Tracking, Fewer WhatsApp Calls',
    cardExcerpt:
      'Package tracking questions and customs inquiries keep phones ringing all day. Here is how a tracking portal, a WhatsApp AI chatbot and simple automations help Jamaican courier and barrel shipping companies deliver faster and cut customer service overhead.',
    image: '/websites-and-ai-for-jamaican-courier-barrel-shipping.webp',
    imageAlt:
      'Smiling Jamaican courier and freight shipping coordinator at a Kingston depot counter with parcels and shipping barrels, holding a phone showing package tracking beside a logistics tablet.',
    ctaLabel: 'Read the courier & shipping guide',
  },
  {
    path: '/blog/websites-and-ai-for-jamaican-contractors-tradesmen',
    datePublished: '2026-12-30',
    cardTitle:
      'Websites and AI for Jamaican Plumbers, Electricians and Contractors: Faster Quotes, More Confirmed Jobs',
    cardExcerpt:
      'You cannot safely answer calls while on a ladder or working with your tools. Here is how a professional trades website, a WhatsApp AI chatbot and automated quote follow-ups help Jamaican contractors win more high-paying jobs.',
    image: '/websites-and-ai-for-jamaican-contractors-tradesmen.webp',
    imageAlt:
      'Smiling Jamaican contractor and tradesman in work gear at a residential renovation site with blueprints and a tablet, holding a smartphone showing a WhatsApp customer quote.',
    ctaLabel: 'Read the contractors & tradesmen guide',
  },
  {
    path: '/blog/websites-and-ai-for-jamaican-car-washes-auto-detailing',
    datePublished: '2026-12-30',
    cardTitle:
      'Websites and AI for Jamaican Car Washes and Auto Detailing: More Booked Slots, Less Waiting on Site',
    cardExcerpt:
      'Stop losing weekend business to long wash-bay queues and quiet mid-week mornings. Here is how an online booking system, a WhatsApp AI chatbot and automated reminders help Jamaican car washes and detailers maximize revenue.',
    image: '/websites-and-ai-for-jamaican-car-washes-auto-detailing.webp',
    imageAlt:
      'Smiling Jamaican auto detailing specialist in a branded polo shirt beside a gleaming luxury car in a clean Kingston detailing bay, holding a phone showing appointment bookings next to a tablet.',
    ctaLabel: 'Read the car wash & detailing guide',
  },
  {
    path: '/blog/websites-and-ai-for-jamaican-guesthouses-villas',
    datePublished: '2026-12-30',
    cardTitle:
      'Websites and AI for Jamaican Guesthouses, Villas and Airbnb Hosts: More Direct Bookings, Fewer Platform Fees',
    cardExcerpt:
      'Keep more of every stay and stop answering the same guest questions at midnight. Here is how a direct booking website, a WhatsApp AI chatbot and simple automations help Jamaican villas, guesthouses and Airbnb hosts.',
    image: '/websites-and-ai-for-jamaican-guesthouses-villas.webp',
    imageAlt:
      'Smiling Jamaican villa host on a sunny veranda overlooking a pool and the Caribbean sea, holding a phone with a WhatsApp guest message next to a tablet displaying a villa booking website.',
    ctaLabel: 'Read the villas & guesthouses guide',
  },
  {
    path: '/blog/websites-and-ai-for-jamaican-hardware-stores',
    datePublished: '2026-12-30',
    cardTitle:
      'Websites and AI for Jamaican Hardware Stores and Building Supply Shops: More Orders, Fewer Missed Calls',
    cardExcerpt:
      'Contractors and homeowners call all day asking what is in stock. Here is how a website or online catalog, a WhatsApp AI chatbot and simple automations help Jamaican hardware stores quote faster and win more repeat orders.',
    image: '/websites-and-ai-for-jamaican-hardware-stores.webp',
    imageAlt:
      'Smiling Jamaican hardware store owner at the counter holding a phone with a WhatsApp enquiry next to a tablet showing an online hardware catalog, with tools, paint cans and lumber behind him.',
    ctaLabel: 'Read the hardware store guide',
  },
  {
    path: '/blog/websites-and-ai-for-jamaican-tour-operators-drivers',
    datePublished: '2026-12-30',
    cardTitle:
      'Websites and AI for Jamaican Tour Operators, Private Drivers and Car Rentals: More Direct Bookings, Fewer Missed Enquiries',
    cardExcerpt:
      'Airport transfers, island excursions and car-rental requests come in while you are on the road. Here is how a website, a WhatsApp AI chatbot and simple automations help Jamaican tour operators and drivers win more direct bookings.',
    image: '/websites-and-ai-for-jamaican-tour-operators-drivers.webp',
    imageAlt:
      'Smiling Jamaican tour operator and private driver beside a white passenger van along the coast, holding a phone with a WhatsApp booking enquiry next to a tablet showing a Jamaica tours and excursions website.',
    ctaLabel: 'Read the tour operators guide',
  },
  {
    path: '/blog/ecommerce-website-jamaica',
    datePublished: '2026-12-19',
    cardTitle:
      'E-commerce Website in Jamaica: Sell Online, Take Orders and Get Paid',
    cardExcerpt:
      'Thinking about an e-commerce website in Jamaica? Learn what a good online store needs, from product pages and payments to delivery and WhatsApp orders, and how RosuePro builds one for your Kingston business.',
    image: '/ecommerce-website-jamaica.webp',
    imageAlt:
      'Kingston boutique owner packing a customer order into a paper bag beside a laptop showing an online store with an order received notification and a phone with a WhatsApp order',
    ctaLabel: 'Read e-commerce guide',
  },
  {
    path: '/blog/websites-and-ai-for-kingston-event-planners-caterers',
    datePublished: '2026-12-04',
    cardTitle:
      'Websites and AI for Kingston Event Planners and Caterers: More Bookings, Fewer Missed Enquiries',
    cardExcerpt:
      'Weddings, Christmas parties, corporate functions and nine-nights all start with an enquiry. Here is how a website, a WhatsApp AI chatbot and simple automations help Kingston event planners and caterers reply fast and book more events.',
    image: '/websites-and-ai-for-kingston-event-planners-caterers.webp',
    imageAlt:
      'Kingston event planner holding a phone with a WhatsApp enquiry beside a tablet showing her event website, with a Jamaican catering buffet and a garden venue lit for an evening event.',
    ctaLabel: 'Read the event planners guide',
  },
  {
    path: '/blog/website-maintenance-kingston',
    datePublished: '2026-12-01',
    cardTitle:
      'Website Maintenance in Kingston: Keep Your Business Website Fast, Safe and Up to Date',
    cardExcerpt:
      'Website maintenance in Kingston from RosuePro: updates, backups, security and speed checks, and quick content changes, so your site keeps bringing in customers. Get a quote.',
    image: '/website-maintenance-kingston.webp',
    imageAlt:
      'Kingston business owner at her desk with a laptop showing a website health dashboard with green checks and a security shield, a WhatsApp chat on her phone, and the Blue Mountains through the window',
    ctaLabel: 'Read the maintenance guide',
  },
  {
    path: '/blog/websites-and-ai-for-kingston-gyms-fitness-trainers',
    datePublished: '2026-11-01',
    cardTitle:
      'Websites and AI for Kingston Gyms and Personal Trainers: More Sign-Ups, Fewer Missed Messages',
    cardExcerpt:
      'How Kingston gyms, fitness studios and personal trainers can use a website, online class bookings, an AI chatbot and WhatsApp automations to sign up more members and keep them coming back.',
    image: '/websites-and-ai-for-kingston-gyms-fitness-trainers.webp',
    imageAlt:
      'A smiling Kingston personal trainer in a green and gold shirt holds up a phone showing a class booking calendar and a chat bubble, while a group fitness class trains with kettlebells in a bright gym with palm trees and the Blue Mountains behind.',
    ctaLabel: 'Read the gym guide',
  },
  {
    path: '/blog/online-booking-system-kingston',
    datePublished: '2026-10-29',
    cardTitle: 'Online booking system in Kingston: let customers book 24/7',
    cardExcerpt:
      'How Kingston businesses can take bookings around the clock, send WhatsApp reminders and cut no-shows with a RosuePro online booking system, chatbot and automations.',
    image: '/online-booking-system-kingston.webp',
    imageAlt:
      'A laptop showing an online booking calendar with free time slots and a phone showing a WhatsApp booking confirmation, on a desk with a clock, a palm tree and the Blue Mountains behind.',
    ctaLabel: 'Read online booking guide',
  },
  {
    path: '/blog/websites-and-ai-for-kingston-real-estate-agents',
    datePublished: '2026-10-26',
    cardTitle:
      'Websites and AI for Kingston Real Estate Agents: More Qualified Leads, Fewer Missed Enquiries',
    cardExcerpt:
      'How Kingston realtors and property managers can use a listings website, an AI chatbot and WhatsApp automations to capture more serious buyers and tenants.',
    image: '/websites-and-ai-for-kingston-real-estate-agents.webp',
    imageAlt:
      'A smiling Kingston real estate agent outside a modern townhouse holding a phone that shows property listings and a WhatsApp button, with the Blue Mountains behind.',
    ctaLabel: 'Read the real estate guide',
  },
  {
    path: '/blog/landing-page-kingston',
    datePublished: '2026-10-23',
    cardTitle:
      'Landing Page Design in Kingston: Turn Clicks into WhatsApp Enquiries',
    cardExcerpt:
      'Need a landing page in Kingston? Learn what a high-converting landing page needs, how it links to WhatsApp and ads, and get a quote from RosuePro.',
    image: '/landing-page-kingston.webp',
    imageAlt:
      'A Kingston shop owner holding a phone showing a landing page with a WhatsApp button, next to a laptop displaying the same page, with the Blue Mountains behind.',
    ctaLabel: 'Read the landing page guide',
  },
  {
    path: '/blog/websites-and-ai-for-kingston-medical-dental-clinics',
    datePublished: '2026-10-20',
    cardTitle:
      'Websites and AI for Kingston Medical and Dental Clinics: Fewer No-Shows, Easier Bookings',
    cardExcerpt:
      'How Kingston doctors\' offices and dental clinics use a simple website, a WhatsApp chatbot and AI reminders to answer patients faster and cut no-shows.',
    image: '/websites-and-ai-for-kingston-medical-dental-clinics.webp',
    imageAlt:
      'Receptionist at a bright Kingston medical and dental clinic front desk while a patient books an appointment on her phone',
    ctaLabel: 'Read the clinic guide',
  },
  {
    path: '/blog/website-repair-jamaica',
    datePublished: '2026-10-17',
    cardTitle:
      'Website Repair in Jamaica: How to Fix a Slow, Broken or Outdated Business Website',
    cardExcerpt:
      'Website repair in Jamaica from RosuePro — fixes slow, broken, hacked or outdated business websites, fully remote over WhatsApp. Get a quote.',
    image: '/website-repair-jamaica.webp',
    imageAlt:
      'Laptop showing a broken business website on one side and the repaired, mobile-friendly version on the other, beside a phone and repair tools in a Jamaican home office',
    ctaLabel: 'Read website repair guide',
  },
  {
    path: '/blog/websites-and-ai-for-jamaican-auto-garages-mechanics',
    datePublished: '2026-10-14',
    cardTitle:
      'Websites and AI for Kingston Auto Garages and Mechanics: Fewer Missed Calls, More Booked Jobs',
    cardExcerpt:
      'How Kingston garages and mechanics can catch missed calls, take WhatsApp bookings and quote requests, and send "is my car ready?" updates with RosuePro websites, chatbots and automations.',
    image: '/websites-and-ai-for-jamaican-auto-garages-mechanics.webp',
    imageAlt:
      'Mechanic working under a car on a lift in a Kingston garage, with a WhatsApp booking chat on a phone',
    ctaLabel: 'Read the garage guide',
  },
  {
    path: '/blog/ai-automation-jamaica',
    datePublished: '2026-10-11',
    cardTitle: 'AI Automation Jamaica: Practical Ways Small Businesses Save Time in 2026',
    cardExcerpt:
      'Looking for AI automation Jamaica? RosuePro builds AI automations, chatbots, and landing pages for small businesses — practical ways to save time on follow-ups and admin. Get a quote on WhatsApp.',
    image: '/ai-automation-jamaica.webp',
    imageAlt: 'Kingston small business owner using AI automation for reminders and follow-ups',
    ctaLabel: 'Read AI automation guide',
  },
  {
    path: '/blog/websites-and-ai-for-jamaican-funeral-homes-memorials',
    datePublished: '2026-10-03',
    cardTitle: 'How Jamaican funeral homes can serve families online with AI',
    cardExcerpt:
      'When families need service times, chapel directions, and tributes shared with relatives abroad, phone calls at every hour can overwhelm staff. A respectful website, memorial pages, WhatsApp chatbots, and light automations from RosuePro help funeral homes in Jamaica answer with dignity.',
    image: '/websites-and-ai-for-jamaican-funeral-homes-memorials.webp',
    imageAlt: 'Respectful Jamaican memorial chapel exterior for a funeral home website',
    ctaLabel: 'Read funeral home guide',
  },
  {
    path: '/blog/whatsapp-chatbot-for-business-jamaica',
    datePublished: '2026-09-30',
    cardTitle: 'WhatsApp Chatbot for Business Jamaica: How Small Businesses Reply Faster in 2026',
    cardExcerpt:
      'Looking for a WhatsApp chatbot for business Jamaica? This guide explains what a bot does for Kingston small businesses, who it suits, and how to get a quote from RosuePro.',
    image: '/whatsapp-chatbot-for-business-jamaica.webp',
    imageAlt: 'Smartphone showing a WhatsApp business chatbot conversation for a Jamaican small business',
    ctaLabel: 'Read WhatsApp chatbot guide',
  },
  {
    path: '/blog/website-design-jamaica-price',
    datePublished: '2026-09-27',
    cardTitle: 'Website Design Jamaica Price: What a Website Really Costs in 2026',
    cardExcerpt:
      'If you have searched for website design Jamaica price, you have probably noticed that the answers are all over the place. This guide sets out what drives website cost in Jamaica, what a landing page is, and how RosuePro quotes projects.',
    image: '/website-design-jamaica-price.webp',
    imageAlt: 'Kingston business owner reviewing a landing page on a laptop with WhatsApp open on her phone',
    ctaLabel: 'Read website design price guide',
  },
  {
    path: '/blog/pack-my-cart-helps-jamaican-supermarkets',
    datePublished: '2026-09-20',
    cardTitle: 'How Pack My Cart helps Jamaican supermarket owners sell online',
    cardExcerpt:
      'If you run a supermarket or mini-mart in Jamaica, most of your day still happens on the shop floor — stock, suppliers, the line at the till, and a phone full of WhatsApp questions. Pack My Cart is built for customers who expect to browse prices, build a cart, and choose delivery or pick-up without waiting for a reply.',
    image: '/Screenshot 2025-08-03 160451.png',
    imageAlt: 'Pack My Cart online supermarket platform for Jamaica',
    ctaLabel: 'Read Pack My Cart article',
  },
  {
    path: '/blog/websites-and-ai-for-jamaican-restaurants-cookshops',
    datePublished: '2026-09-26',
    cardTitle: 'How Jamaican restaurants and cook shops can fill more tables with a website and AI',
    cardExcerpt:
      'If you run a restaurant or cook shop in Jamaica, your phone is part of the kitchen. A simple business website, an AI chatbot for common questions, and light automations give customers a clear place to see your menu — and give you fewer of the same messages to answer by hand.',
    image: '/jamaican-restaurant-cookshop-blog.png',
    imageAlt: 'Websites and AI for Jamaican restaurants and cook shops',
    ctaLabel: 'Read restaurant and cook shop tips',
  },
  {
    path: '/blog/websites-and-ai-for-jamaican-salons-barbershops',
    datePublished: '2026-09-23',
    cardTitle: 'How Jamaican salon and barbershop owners can win more bookings with a website and AI',
    cardExcerpt:
      'If you run a salon or barbershop in Jamaica, your phone is probably a second workplace. A simple business website, an AI chatbot for common questions, and light automations give customers a clear place to learn about you — and give you fewer of the same messages to answer by hand.',
    image: '/jamaican-salon-barbershop-blog.png',
    imageAlt: 'Websites and AI for Jamaican salons and barbershops',
    ctaLabel: 'Read salon and barbershop tips',
  },
  {
    path: '/blog/basic-tips-market-music',
    datePublished: '2025-04-08',
    cardTitle: 'Basic Tips on how to Market your music',
    cardExcerpt:
      'In the fast paced and constantly evolving music world we currently live in, and one which boasts of thousands and thousands of music artistes, the success of nowadays musicians especially the upcoming ones is almost not guaranteed unless some pertinent things are put into consideration. In this article, I have decided to put together a few tips for upcoming musicians like you that will definitely help your career push.',
    image: '/headphones-4595492_1280.jpg',
    imageAlt: 'Headphones for music and online promotion',
    ctaLabel: 'Read music marketing tips',
  },
];

function getBlogPostByPath(path) {
  const normalized = path.replace(/\/$/, '');
  return blogPosts.find((post) => post.path === normalized);
}

function blogPostsByNewest() {
  return [...blogPosts].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

function formatPublishedDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-JM', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

module.exports = {
  blogPosts,
  getBlogPostByPath,
  blogPostsByNewest,
  formatPublishedDate,
};
