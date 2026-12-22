export const CLINIC = {
  name: "Dr. Avanthika's Dentistry",
  shortName: "Dr. Avanthika's",
  tagline: "Multispeciality Dental Clinic • Hasthampatti, Salem",
  address: "Itteri Road, MBS Nagar, Hasthampatti, Salem, Tamil Nadu – 636007",
  phoneDisplay: "+91 99433 14747",
  phoneHref: "tel:+919943314747",
  whatsappHref:
    "https://wa.me/919943314747?text=Hello%20Dr.%20Avanthika's%20Dentistry%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment.",
  instagramHref: "https://www.instagram.com/dr.avanthika_dentistry/",
  mapsHref:
    "https://www.google.com/maps/place/Dr.AVANTHIKA'S+DENTISTRY/@11.6740786,78.1589479,17z/data=!3m1!4b1!4m6!3m5!1s0x3babf17f040bee13:0x965dc7e61ae132b9!8m2!3d11.6740734!4d78.1615228!16s%2Fg%2F11s9hc82lr?entry=ttu",
  hours: [
    { days: "Mon – Thu & Sat", time: "10:00 AM – 8:00 PM" },
    { days: "Friday", time: "8:00 AM – 8:00 PM" },
    { days: "Sunday", time: "10:00 AM – 3:00 PM" },
  ],
};

export const WHY_CHOOSE = [
  {
    title: "Multispeciality Care",
    description: "All dental treatments by specialists in one place.",
    accent: "var(--light-blue)",
    icon: "stethoscope",
  },
  {
    title: "Advanced Technology",
    description:
      "Intraoral scanner for accurate, comfortable digital impressions with no messy moulds.",
    accent: "var(--mint)",
    icon: "scan",
  },
  {
    title: "Spacious & Modern",
    description: "Multiple dental chairs for faster appointments and zero waiting.",
    accent: "var(--pale-blue)",
    icon: "building",
  },
  {
    title: "100% Sterilization",
    description: "Strict hygiene protocols for your complete safety.",
    accent: "var(--coral)",
    icon: "shield",
  },
  {
    title: "Caring Team",
    description: "Trained, friendly assistants who make you feel at ease.",
    accent: "rgba(245, 189, 53, 0.25)",
    icon: "heart",
  },
];

export const DOCTOR_INFO = {
  name: "Dr. Avanthika",
  role: "Specialist Orthodontist & Certified Invisalign Provider",
  experience: "10+ Years of Experience",
  cases: "4,000+ Cases Treated",
  bio: "With 10+ years of experience, Dr. Avanthika is a specialist Orthodontist and certified Invisalign provider, expert in aligners and braces. She has treated 4,000+ cases and also provides general dentistry for all age groups, with a gentle and patient-oriented approach to every treatment.",
  qualificationsNote:
    "MDS (Orthodontics & Dentofacial Orthopaedics) — Verified registration details available at the clinic.",
};

export const SERVICES = [
  {
    slug: "general-dentistry",
    path: "/services/general-dentistry",
    title: "General Dentistry",
    shortDesc:
      "Comprehensive oral check-ups, preventive care, and gentle dental treatments for all age groups.",
    category: "Preventive & Routine Care",
    badge: "All Age Groups",
    accent: "var(--light-blue)",
    overview:
      "Routine dental examinations and preventive care help detect issues early and keep your teeth and gums healthy. At Dr. Avanthika's Dentistry, we provide gentle general dentistry for children, adults, and seniors.",
    highlights: [
      "Detailed oral examination and digital assessment",
      "Preventive care plans tailored to your needs",
      "Intraoral scanner for comfortable digital impressions",
      "Clear explanation of treatment options before any procedure",
    ],
  },
  {
    slug: "dental-cleaning",
    path: "/services/dental-cleaning",
    title: "Dental Cleaning",
    shortDesc:
      "Ultrasonic scaling and polishing to remove plaque, tartar, and surface stains gently.",
    category: "Preventive Care",
    badge: "Hygiene & Gum Care",
    accent: "var(--mint)",
    overview:
      "Professional dental cleaning removes hardened tartar and plaque buildup that daily brushing cannot reach, supporting healthy gums and fresh breath.",
    highlights: [
      "Gentle ultrasonic scaling for plaque and tartar removal",
      "Tooth polishing for a smooth, clean finish",
      "Gum health check and personalized oral hygiene guidance",
      "Strict 100% sterilization protocols for every visit",
    ],
  },
  {
    slug: "dental-fillings",
    path: "/services/dental-fillings",
    title: "Dental Fillings",
    shortDesc:
      "Tooth-colored composite fillings that blend naturally with your teeth and restore strength.",
    category: "Restorative Care",
    badge: "Tooth-Colored",
    accent: "var(--pale-blue)",
    overview:
      "We use modern tooth-colored composite fillings to repair cavities and minor tooth damage while matching the natural shade of your smile.",
    highlights: [
      "Natural-looking tooth-colored composite materials",
      "Conservative preparation preserving healthy tooth structure",
      "Comfortable, pain-free restorative procedure",
      "Durable bite restoration for everyday chewing",
    ],
  },
  {
    slug: "root-canal-treatment",
    path: "/services/root-canal-treatment",
    title: "Root Canal Treatment",
    shortDesc:
      "Single-day RCTs designed to relieve toothache and save your natural tooth comfortably.",
    category: "Endodontics",
    badge: "Single-Day RCT",
    accent: "var(--coral)",
    overview:
      "Root canal treatment removes infection from inside the tooth and seals it to prevent further pain. Our clinic offers single-day RCTs for eligible cases with modern precision.",
    highlights: [
      "Single-day RCT options for faster relief",
      "Gentle anaesthesia for a comfortable experience",
      "Thorough cleaning and sealing of root canals",
      "Follow-up crown protection when recommended",
    ],
  },
  {
    slug: "braces",
    path: "/services/braces",
    title: "Braces",
    shortDesc:
      "Precision orthodontic braces by a specialist Orthodontist with 4,000+ cases treated.",
    category: "Orthodontics",
    badge: "Specialist Care",
    accent: "var(--light-blue)",
    overview:
      "Led by Dr. Avanthika, a specialist Orthodontist with 10+ years of experience, our braces treatments align teeth and correct bite issues for teens and adults.",
    highlights: [
      "Metal and ceramic braces options",
      "Digital treatment planning with intraoral scanning",
      "Regular, comfortable adjustment visits",
      "Customized retention plan after braces removal",
    ],
  },
  {
    slug: "invisalign",
    path: "/services/invisalign",
    title: "Invisalign / Invisible Aligners",
    shortDesc:
      "Clear, removable aligners planned with a Certified Invisalign Provider and 3D digital scans.",
    category: "Orthodontics",
    badge: "Certified Provider",
    accent: "var(--mint)",
    overview:
      "As a Certified Invisalign Provider, Dr. Avanthika designs clear aligner plans using our intraoral scanner—no messy moulds required.",
    highlights: [
      "3D digital impressions with our intraoral scanner",
      "Virtually invisible, removable aligner trays",
      "Eat, brush, and floss without brackets or wires",
      "Supervised by a specialist Orthodontist",
    ],
  },
  {
    slug: "tooth-extraction",
    path: "/services/tooth-extraction",
    title: "Tooth Extraction",
    shortDesc:
      "Gentle tooth removal and wisdom tooth extraction, including minor and major surgical procedures.",
    category: "Oral Surgery",
    badge: "Wisdom Tooth Care",
    accent: "var(--pale-blue)",
    overview:
      "Whether it is a simple extraction or an impacted wisdom tooth, our team prioritizes your comfort with careful anaesthesia and clear aftercare instructions.",
    highlights: [
      "Simple and surgical wisdom tooth extractions",
      "Minor and major oral surgical procedures",
      "Strict sterilization and infection-control standards",
      "Clear post-extraction recovery guidance",
    ],
  },
  {
    slug: "crowns-and-bridges",
    path: "/services/crowns-and-bridges",
    title: "Crowns and Bridges",
    shortDesc:
      "Custom-fitted dental crowns and bridges crafted from accurate digital scans.",
    category: "Prosthodontics",
    badge: "Digital Fit",
    accent: "rgba(245, 189, 53, 0.22)",
    overview:
      "Crowns protect weakened or root-canal-treated teeth, while bridges replace one or more missing teeth to restore your bite and smile.",
    highlights: [
      "Accurate digital impressions without messy moulds",
      "Natural-looking ceramic and zirconia options",
      "Restores chewing comfort and tooth alignment",
      "Custom shade matching to surrounding teeth",
    ],
  },
  {
    slug: "cosmetic-dentistry",
    path: "/services/cosmetic-dentistry",
    title: "Cosmetic Dentistry / Veneers",
    shortDesc:
      "Teeth whitening and aesthetic smile enhancements tailored to your facial harmony.",
    category: "Cosmetic Care",
    badge: "Teeth Whitening",
    accent: "var(--coral)",
    overview:
      "From professional teeth whitening to custom veneers, we help brighten and refine your smile with conservative, natural-looking treatments.",
    highlights: [
      "Safe, in-clinic teeth whitening treatments",
      "Custom veneers for chipped, gapped, or stained teeth",
      "Digital smile assessment before starting",
      "Balanced, natural-looking results",
    ],
  },
  {
    slug: "dental-implants",
    path: "/services/dental-implants",
    title: "Dental Implants",
    shortDesc:
      "Long-lasting tooth replacement that looks, feels, and functions like a natural tooth.",
    category: "Implantology",
    badge: "Permanent Solution",
    accent: "var(--light-blue)",
    overview:
      "Dental implants replace missing tooth roots with biocompatible titanium posts, supporting natural-looking crowns without affecting adjacent teeth.",
    highlights: [
      "Single-tooth and multiple-tooth implant options",
      "Thorough diagnostic planning before placement",
      "Restores natural biting strength and confidence",
      "100% sterilized surgical environment",
    ],
  },
  {
    slug: "dentures",
    path: "/services/dentures",
    title: "Dentures",
    shortDesc:
      "Comfortable partial and complete dentures designed for a natural fit and confident speech.",
    category: "Prosthodontics",
    badge: "Custom Fit",
    accent: "var(--mint)",
    overview:
      "We craft well-fitting partial and complete dentures that restore your ability to eat comfortably and smile with confidence.",
    highlights: [
      "Complete and partial denture options",
      "Careful bite alignment for everyday comfort",
      "Follow-up adjustments for a secure fit",
      "Guidance on daily denture care and hygiene",
    ],
  },
  {
    slug: "childrens-dentistry",
    path: "/services/childrens-dentistry",
    title: "Children's Dentistry",
    shortDesc:
      "Child speciality dentistry in a warm, friendly setting that helps kids feel safe and relaxed.",
    category: "Pediatric Care",
    badge: "Kid-Friendly",
    accent: "rgba(245, 189, 53, 0.22)",
    overview:
      "Our child speciality dentistry focuses on gentle check-ups, cavity prevention, and early orthodontic guidance so children build lifelong healthy habits.",
    highlights: [
      "Calm, friendly team trained to ease dental anxiety",
      "Preventive check-ups and gentle cleanings",
      "Early monitoring of jaw and tooth development",
      "Parent-friendly guidance on brushing and nutrition",
    ],
  },
];

export const EXTRA_SPECIALTIES = [
  "Teeth Whitening",
  "TMJ Therapy",
  "Minor and Major Surgical Procedures",
  "Wisdom Tooth Extraction",
  "Single-Day RCTs",
];

export const FAQS = [
  {
    q: "Where is Dr. Avanthika's Dentistry located?",
    a: "We are located at Itteri Road, MBS Nagar, Hasthampatti, Salem, Tamil Nadu – 636007.",
  },
  {
    q: "What are your clinic hours?",
    a: "We are open Monday to Thursday & Saturday from 10:00 AM to 8:00 PM, Friday from 8:00 AM to 8:00 PM, and Sunday from 10:00 AM to 3:00 PM.",
  },
  {
    q: "How can I book an appointment?",
    a: "You can call us directly at 099433 14747 or message us on WhatsApp using the Contact / WhatsApp buttons on this website.",
  },
  {
    q: "Does Dr. Avanthika offer Invisalign and braces?",
    a: "Yes. Dr. Avanthika is a Specialist Orthodontist and Certified Invisalign Provider with 10+ years of experience and 4,000+ cases treated.",
  },
  {
    q: "Do you use digital scanning instead of messy dental moulds?",
    a: "Yes! Our clinic uses an intraoral scanner for accurate, comfortable digital impressions without messy moulds.",
  },
  {
    q: "Is the clinic suitable for children?",
    a: "Yes, we provide child speciality dentistry and general dentistry for all age groups in a gentle, welcoming environment.",
  },
];
