import type { Metadata } from "next";

export interface BlogSectionContent {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  slug: string;
  excerpt: string;
  content: BlogSectionContent[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Ultimate Guide to Japanese Import Cars",
    category: "Guides",
    date: "Jan 10, 2024",
    readTime: "6 min read",
    image: "/images/blogs/blog-1.webp",
    slug: "japanese-import-cars",
    excerpt:
      "Everything you need to know about buying Toyota used cars, navigating VRT, and why Japanese imports are the smartest choice for Galway drivers in 2024.",
    content: [
      {
        heading: "Why Irish drivers consider Japanese imports",
        paragraphs: [
          "Japanese imports can offer a broad choice of well-equipped cars, including models and specifications that are less common in the Irish market. Many buyers are drawn to their comfort, efficient engines and useful technology.",
          "The right car still depends on your needs. Compare the full ownership cost, the vehicle's condition and its history rather than choosing on specification alone.",
        ],
      },
      {
        heading: "Check the details before you buy",
        paragraphs: [
          "Ask for the vehicle identification number, service records and any available history documents. Check that the details match the car and ask how mileage and previous ownership have been verified.",
          "Confirm that the car is registered and ready for Irish roads, and make sure any applicable taxes and registration costs are clearly explained in the advertised price.",
        ],
        bullets: [
          "Review service and inspection records.",
          "Confirm registration, tax and ownership documents.",
          "Arrange an independent inspection if you are unsure.",
        ],
      },
      {
        heading: "Make the decision with confidence",
        paragraphs: [
          "Take a test drive on roads similar to your regular routes. Check visibility, controls and comfort, and listen for anything unusual during both slow driving and acceleration.",
          "A reputable seller should welcome questions and explain what is included in the sale. Compare like-for-like cars and take time to review the paperwork before committing.",
        ],
      },
    ],
  },
  {
    id: "2",
    title: "5 Vital Things to Check Before Buying a Used Car in Galway",
    category: "Buying Advice",
    date: "Feb 02, 2024",
    readTime: "5 min read",
    image: "/images/blogs/blog-2.webp",
    slug: "buying-used-car-galway",
    excerpt:
      "Buying a car in the West comes with unique considerations. From checking coastal salt-water chassis corrosion to verifying local service histories, here is what Galway buyers need to know before handing over cash.",
    content: [
      {
        heading: "Start with the car's history",
        paragraphs: [
          "Ask to see service invoices, inspection records and ownership documents. Check that the registration and vehicle identification details match across the paperwork and the car itself.",
          "A clear history helps you understand how the car has been maintained. If something is missing or unclear, ask the seller to explain it before you make a decision.",
        ],
      },
      {
        heading: "Inspect condition inside and out",
        paragraphs: [
          "Look over the bodywork in daylight and check tyres, lights, glass and the interior. Under the bonnet, look for obvious leaks or damage, and ask about any warning lights or recent repairs.",
          "If the car has been used near the coast or on rural roads, pay attention to the underside and wheel arches. An independent mechanic can help assess anything you cannot confidently check yourself.",
        ],
        bullets: [
          "Compare the odometer reading with available records.",
          "Check the NCT status and any advisories.",
          "Test the features you expect to use every day.",
        ],
      },
      {
        heading: "Take a proper test drive",
        paragraphs: [
          "Drive long enough to try different speeds, braking and parking. Notice how the car starts, steers and changes gear, and make sure it feels comfortable on the kinds of roads you use.",
          "Before paying, confirm the agreed price, what is included and the process for transferring ownership. Never feel rushed into a purchase you have not had time to check.",
        ],
      },
    ],
  },
  {
    id: "3",
    title: "The Best Used Commuter Cars for the Galway-to-Dublin M6 Drive",
    category: "Vehicle Reviews",
    date: "Mar 18, 2024",
    readTime: "4 min read",
    image: "/images/blogs/blog-4.webp",
    slug: "best-commuter-cars-galway",
    excerpt:
      "Commuting from Galway to Dublin weekly or daily? We round up the most fuel-efficient, reliable, and comfortable used saloons and hatchbacks that make the M6 journey effortless and affordable.",
    content: [
      {
        heading: "Prioritise comfort for the long run",
        paragraphs: [
          "A regular motorway journey makes seat support, cabin noise and a relaxed driving position especially important. Take a longer test drive if possible and check that the controls are easy to reach.",
          "A hatchback may suit drivers who value compact dimensions and flexible storage, while a saloon can offer a quieter, more spacious cabin. Choose based on your passengers, luggage and parking needs.",
        ],
      },
      {
        heading: "Balance efficiency with your real mileage",
        paragraphs: [
          "Compare official consumption figures as a starting point, then consider your actual routes and annual mileage. Fuel type and engine size are only part of the picture: condition, servicing and tyres also affect running costs.",
          "Look at the full cost of ownership, including motor tax, insurance, maintenance and any finance payments. A lower purchase price is not always the least expensive choice over time.",
        ],
        bullets: [
          "Check service history and upcoming maintenance.",
          "Try the car at motorway speed and in town traffic.",
          "Compare insurance and tax before settling on a model.",
        ],
      },
      {
        heading: "Choose the car you will enjoy driving",
        paragraphs: [
          "Useful driver assistance, clear phone connectivity and good visibility can make repeated trips easier. Test the features yourself rather than assuming they are included from a model name or advert.",
          "The best commuter car is the one that fits your budget and daily routine. Compare a few well-maintained options and give yourself time to make a considered choice.",
        ],
      },
    ],
  },
  {
    id: "4",
    title: "Buying a Used Car in Galway: Showroom Warranty vs Private Cash Sales",
    category: "Buying Advice",
    date: "Apr 05, 2024",
    readTime: "5 min read",
    image: "/images/blogs/blog-5.webp",
    slug: "galway-car-showroom-warranty",
    excerpt:
      "Thinking of buying a car privately on DoneDeal or Facebook Marketplace in Galway? Learn why consumer rights, dealership warranties, and rigorous pre-sale checks offer far better protection in the long run.",
    content: [
      {
        heading: "Understand who you are buying from",
        paragraphs: [
          "A private sale and a purchase from a motor trader are different transactions, with different protections and responsibilities. Make sure you know which applies and get the seller's details in writing.",
          "Ask exactly what the price includes, whether any warranty is offered and how concerns after the sale will be handled. Read the terms rather than relying on a verbal summary.",
        ],
      },
      {
        heading: "Compare the car and the paperwork",
        paragraphs: [
          "Regardless of where you buy, check the car's condition, service records and ownership documents. Confirm that the registration details match and that the seller is entitled to sell the vehicle.",
          "A warranty can provide additional reassurance, but its value depends on the written terms, duration, exclusions and claims process. Ask for these details before agreeing to buy.",
        ],
        bullets: [
          "Request a written description of the vehicle's condition.",
          "Review warranty coverage and exclusions carefully.",
          "Keep copies of the advert, invoice and all communications.",
        ],
      },
      {
        heading: "Do not let price be the only factor",
        paragraphs: [
          "A lower price can be appealing, but factor in inspection costs, immediate maintenance and the support available if a problem arises. A thorough inspection is worthwhile for any used car.",
          "Take your time, compare similar vehicles and seek independent advice if you are unsure. A clear, documented purchase is easier to understand and manage later.",
        ],
      },
    ],
  },
  {
    id: "5",
    title: "Top Used SUVs and 4x4s for Navigating Connemara’s Rural Roads",
    category: "Vehicle Reviews",
    date: "May 12, 2024",
    readTime: "6 min read",
    image: "/images/blogs/blog-6.webp",
    slug: "used-suvs-galway-connemara",
    excerpt:
      "Rural roads in the West require a vehicle that can handle tight bends, uneven surfaces, and harsh winter weather. Here are the top pre-owned SUVs perfect for Connemara families and commuters.",
    content: [
      {
        heading: "Match the vehicle to the roads you drive",
        paragraphs: [
          "An SUV's raised seating position and ground clearance can suit some rural journeys, but size and capability vary considerably between models. Think about your usual roads, parking and how often you carry passengers or bulky items.",
          "Four-wheel drive is not essential for every driver. Consider the added purchase and running costs, and choose a drivetrain that suits your real use rather than occasional worst-case conditions.",
        ],
      },
      {
        heading: "Check tyres, suspension and service records",
        paragraphs: [
          "Uneven surfaces can put extra demands on tyres and suspension. During an inspection, look for uneven tyre wear, knocks over bumps and signs of previous damage underneath the vehicle.",
          "Ask whether servicing has followed the manufacturer's schedule and check that any four-wheel-drive system has been maintained as required. A professional inspection can identify issues that are difficult to spot on a short viewing.",
        ],
        bullets: [
          "Check that the boot and rear seats suit your needs.",
          "Test visibility, parking sensors and driver assistance.",
          "Compare fuel, tax, insurance and tyre replacement costs.",
        ],
      },
      {
        heading: "Make sure it fits your everyday life",
        paragraphs: [
          "Try the car on a route that reflects your regular driving, including narrow roads and town parking if relevant. Check that access, visibility and ride comfort work for everyone who will use it.",
          "A well-maintained vehicle that fits your needs is more useful than extra capability you rarely use. Compare a few options and review the full history before deciding.",
        ],
      },
    ],
  },
  {
    id: "6",
    title: "How to Find a Reliable Second-Hand Car in Galway Under €15,000",
    category: "Budgeting",
    date: "Jun 20, 2024",
    readTime: "5 min read",
    image: "/images/blogs/blog-7.webp",
    slug: "second-hand-cars-galway-under-10k",
    excerpt:
      "On a strict budget but need a dependable ride? We highlight the best value-for-money used cars currently hitting the market in Galway that won't break the bank on maintenance or tax.",
    content: [
      {
        heading: "Set a realistic total budget",
        paragraphs: [
          "Leave room in your budget for insurance, motor tax, fuel and maintenance. If you spend every euro on the purchase price, an unexpected service or tyre replacement can become difficult to manage.",
          "Compare cars by age, mileage, condition and history rather than price alone. A slightly older car with clear records may be a better fit than a newer vehicle with unanswered questions.",
        ],
      },
      {
        heading: "Look for value, not just a bargain",
        paragraphs: [
          "Popular hatchbacks and compact saloons can offer a useful mix of practicality and running costs. Research a few models that fit your daily routine, then compare the specific cars available rather than relying on general rankings.",
          "Check the NCT status, service invoices, tyres and any advisories. If the car needs immediate work, include a realistic estimate for that work when comparing prices.",
        ],
        bullets: [
          "Get an insurance quote before you commit.",
          "Check the vehicle history and ownership documents.",
          "Arrange an inspection if you are not confident assessing condition.",
        ],
      },
      {
        heading: "Keep the buying process simple",
        paragraphs: [
          "Write down your essential requirements and be prepared to walk away if a car does not meet them. A test drive should include the speeds and conditions you experience most often.",
          "Ask questions, review the paperwork and agree clearly what is included in the sale. A careful process helps protect both your budget and your peace of mind.",
        ],
      },
    ],
  },
  {
    id: "7",
    title: "The Best Automatic Hatchbacks for Driving Around Galway City",
    category: "Vehicle Reviews",
    date: "Jul 08, 2024",
    readTime: "4 min read",
    image: "/images/blogs/blog-8.webp",
    slug: "automatic-hatchbacks-galway-city",
    excerpt:
      "Looking for an easier city commute? Learn what to consider when choosing a used automatic hatchback for Galway traffic, tight parking and weekend trips.",
    content: [
      {
        heading: "Choose a size that suits the city",
        paragraphs: [
          "A compact hatchback can be easier to place on narrow streets and in busy car parks, while still offering useful space for shopping or passengers. Check the boot opening and rear-seat access in person.",
          "Parking sensors and a reversing camera can be helpful, but good visibility matters too. Test the seating position and mirrors before deciding whether a car feels manageable.",
        ],
      },
      {
        heading: "Test the automatic gearbox carefully",
        paragraphs: [
          "During a test drive, pay attention to how the gearbox behaves when pulling away, moving slowly and accelerating. Ask about servicing and check the records for any transmission-related work.",
          "Automatic gearboxes differ between models, so try more than one if you can. The controls should feel intuitive, and the car should behave consistently throughout the drive.",
        ],
        bullets: [
          "Try the car in stop-start traffic as well as on open roads.",
          "Check for smooth engagement when selecting drive and reverse.",
          "Compare insurance, tax and service costs across models.",
        ],
      },
      {
        heading: "Look beyond convenience",
        paragraphs: [
          "Fuel use and maintenance depend on the specific engine, gearbox and condition of the car. Review the vehicle's history and compare the complete running costs against your budget.",
          "A well-maintained automatic that fits your routine can make city driving more relaxed. Take a thorough test drive and ask a trusted mechanic to inspect anything you are unsure about.",
        ],
      },
    ],
  },
  {
    id: "8",
    title: "Cars for Irish Weather: What Galway Drivers Should Look For",
    category: "Guides",
    date: "Aug 14, 2024",
    readTime: "5 min read",
    image: "/images/blogs/blog-9.webp",
    slug: "cars-for-irish-weather-galway",
    excerpt:
      "Rain, dark evenings and changing road conditions are part of driving in the West. Find out which practical features matter when choosing your next used car.",
    content: [
      {
        heading: "Prioritise visibility and lighting",
        paragraphs: [
          "Clear glass, effective wipers and properly working lights make a difference in wet weather and dark winter evenings. Check that the windscreen is free from damage and test every exterior light.",
          "A heated rear window, automatic lights or rain-sensing wipers can be convenient, but inspect the basics first. Features only help when they are in good working order.",
        ],
      },
      {
        heading: "Tyres and braking matter in every season",
        paragraphs: [
          "Look for even tyre wear and check that all four tyres are suitable and in sound condition. Uneven wear may point to alignment or suspension issues that deserve further investigation.",
          "On a test drive, braking should feel consistent and the car should track straight. If you notice vibration, pulling or unusual noises, ask for a professional assessment before proceeding.",
        ],
        bullets: [
          "Test demisters, wipers, washers and all lights.",
          "Check tyre condition and the spare or repair kit.",
          "Review service records for brakes and suspension.",
        ],
      },
      {
        heading: "Choose confidence over a feature checklist",
        paragraphs: [
          "No single body style or drivetrain is right for everyone. Consider your typical journeys, parking, passengers and budget, then test a few cars in conditions similar to your daily drive.",
          "Regular maintenance and good tyres matter more than a long list of optional equipment. A careful inspection helps you understand the condition of the individual car you are considering.",
        ],
      },
    ],
  },
  {
    id: "9",
    title: "A Student’s Guide to Buying Your First Car in Galway",
    category: "Buying Advice",
    date: "Sep 03, 2024",
    readTime: "5 min read",
    image: "/images/blogs/blog-10.webp",
    slug: "student-first-car-guide-galway",
    excerpt:
      "Buying your first car while studying means balancing affordability, insurance and everyday practicality. Use this checklist to make a confident start.",
    content: [
      {
        heading: "Budget for more than the asking price",
        paragraphs: [
          "Before choosing a car, estimate insurance, motor tax, fuel and routine maintenance. Insurance costs can vary significantly by driver and vehicle, so get a quote using the exact registration where possible.",
          "Decide how much you can comfortably spend and keep a reserve for unexpected costs. This makes it easier to compare realistic options without stretching your budget.",
        ],
      },
      {
        heading: "Keep your first car practical",
        paragraphs: [
          "Think about where you will park, how many passengers you carry and whether you need space for sports equipment or luggage. A smaller car may be easier to park, but comfort and safety still matter.",
          "Look for a clear service history, a valid NCT where applicable and paperwork that matches the vehicle. Do not rely on an advert alone to establish the car's condition.",
        ],
        bullets: [
          "Get insurance costs before viewing.",
          "Bring someone experienced to inspect and test drive.",
          "Check the NCT, service records and ownership documents.",
        ],
      },
      {
        heading: "Take your time with the purchase",
        paragraphs: [
          "Arrange a daylight viewing and test drive, and ask direct questions about previous use and any faults. If the answers are unclear, pause and seek advice before paying a deposit.",
          "Review the sale terms and keep copies of relevant documents. Your first car should suit your routine and budget, not simply be the first available option.",
        ],
      },
    ],
  },
  {
    id: "10",
    title: "Used Car Finance in Galway: What to Know Before You Apply",
    category: "Budgeting",
    date: "Oct 16, 2024",
    readTime: "6 min read",
    image: "/images/blogs/blog-11.webp",
    slug: "used-car-finance-galway",
    excerpt:
      "Understand the key terms, monthly costs and questions to ask when comparing finance for a used car in Galway.",
    content: [
      {
        heading: "Work out what you can afford",
        paragraphs: [
          "Start with your monthly budget, including insurance, fuel, tax and maintenance as well as any finance payment. Leave room for changes in your circumstances and unexpected expenses.",
          "The monthly payment alone does not show the total cost. Compare the deposit, term, interest, fees and final amount payable before deciding whether an agreement suits you.",
        ],
      },
      {
        heading: "Compare the terms, not just the headline",
        paragraphs: [
          "Ask for a clear written breakdown of the agreement and take time to understand the repayment schedule. Check whether there are conditions around mileage, ownership or settling the agreement early.",
          "Only provide information through the lender's proper application process, and make sure you understand who is providing the finance. If anything is unclear, ask for an explanation before signing.",
        ],
        bullets: [
          "Compare total repayable amounts across offers.",
          "Check fees, deposit and the length of the agreement.",
          "Read the agreement and keep a copy for your records.",
        ],
      },
      {
        heading: "Choose a car and agreement together",
        paragraphs: [
          "The right finance depends on your personal circumstances and the particular car. Consider how long you plan to keep it and whether the repayments remain manageable over the full term.",
          "Do not borrow more than you are comfortable repaying. Take time to compare options, and seek independent financial guidance if you need help understanding an agreement.",
        ],
      },
    ],
  },
  {
    id: "11",
    title: "How to Buy a Used Car: A Practical Checklist",
    category: "Guides",
    date: "Nov 07, 2024",
    readTime: "5 min read",
    image: "/images/blogs/blog-12.webp",
    slug: "how-to-buy-car",
    excerpt:
      "From setting a budget to checking paperwork and taking a test drive, follow these straightforward steps when buying your next used car.",
    content: [
      {
        heading: "Decide what you need and can afford",
        paragraphs: [
          "Write down the essentials: budget, passenger space, typical journeys and any features you rely on. A short list makes it easier to compare cars objectively and avoid paying for things you do not need.",
          "Include insurance, tax, fuel and maintenance in your budget. Research likely costs before viewing cars so that you can judge each option on its complete ownership cost.",
        ],
      },
      {
        heading: "Inspect the car and its history",
        paragraphs: [
          "View the car in daylight and check the bodywork, tyres, glass, interior and equipment. Ask for service and ownership records, and make sure the registration details match the documents.",
          "A test drive should include a cold start if possible, low-speed manoeuvres and a short drive at normal road speeds. If you are not comfortable inspecting a car, arrange an independent professional check.",
        ],
        bullets: [
          "Confirm the vehicle identity and review its history.",
          "Check the NCT status and any advisories.",
          "Test the brakes, steering, gearbox and key features.",
        ],
      },
      {
        heading: "Review the deal before you agree",
        paragraphs: [
          "Ask the seller to confirm the price, any warranty and what is included in writing. Take time to read the paperwork and clarify any differences between the advert and the vehicle you have viewed.",
          "Do not pay until you are satisfied with the car and the seller's details. Keep copies of the advert, invoice and transfer documents for your records.",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function createBlogMetadata(slug: string): Metadata {
  const post = getBlogPost(slug);

  if (!post) {
    return { title: "Article not found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blogs/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [post.image],
    },
  };
}
