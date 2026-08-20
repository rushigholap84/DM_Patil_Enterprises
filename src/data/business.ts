import {
  Wind,
  Snowflake,
  WashingMachine,
  Tv,
  Microwave,
  Refrigerator,
  ShieldCheck,
  Wrench,
  Phone,
  MessageCircle,
  MapPin,
  Mail,
  Clock,
  Users,
  Home,
  BadgeCheck,
  IndianRupee,
  Zap,
  Package,
  Headphones,
  Star,
} from 'lucide-react';

export const BUSINESS = {
  name: 'DM Patil Enterprises',
  tagline: 'Expert Home Appliance Repair & Installation',
  phoneDisplay: '+91 98765 43210',
  phoneRaw: '+919876543210',
  whatsappDisplay: '+91 98765 43210',
  whatsappRaw: '919876543210',
  email: 'info@dmpatilenterprises.com',
  address: 'Shop No. 12, Main Road, Pune, Maharashtra 411001',
  hours: 'Mon – Sun: 8:00 AM – 9:00 PM',
  experienceYears: 15,
  customersServed: 12000,
  techniciansCount: 25,
  rating: 4.8,
  established: 2009,
};

export const waLink = (message?: string) =>
  `https://wa.me/${BUSINESS.whatsappRaw}${
    message ? `?text=${encodeURIComponent(message)}` : ''
  }`;

export const telLink = `tel:${BUSINESS.phoneRaw}`;

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'AMC Plans', to: '/amc' },
  { label: 'Service Areas', to: '/contact#service-areas' },
  { label: 'FAQs', to: '/contact#faqs' },
  { label: 'Contact', to: '/contact' },
];

export type ServiceId =
  | 'ac-service'
  | 'ac-installation'
  | 'washing-machine'
  | 'tv'
  | 'refrigerator'
  | 'microwave'
  | 'amc';

export interface ServiceInfo {
  id: ServiceId;
  title: string;
  short: string;
  description: string;
  image: string;
  icon: typeof Wind;
  features: string[];
  issues: string[];
  process: string[];
}

export const SERVICES: ServiceInfo[] = [
  {
    id: 'ac-service',
    title: 'AC Service & Repair',
    short:
      'Complete servicing, gas refilling, and repair for split, window, and inverter ACs.',
    description:
      'Our certified technicians handle every aspect of air conditioner maintenance — from deep cleaning and coil servicing to gas top-up, compressor replacement, and PCB repair. We service all major brands including Daikin, Voltas, LG, Samsung, and Carrier, restoring cooling efficiency and lowering your electricity bills.',
    image:
      'https://images.pexels.com/photos/7347538/pexels-photo-7347538.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: Wind,
    features: [
      'Deep coil & filter cleaning',
      'Gas refilling & leak detection',
      'Compressor & capacitor replacement',
      'PCB and sensor repair',
      'Cooling performance optimization',
    ],
    issues: [
      'AC not cooling sufficiently',
      'Water leakage from indoor unit',
      'Unusual noise or vibration',
      'Foul smell during operation',
      'Tripping circuit breaker',
    ],
    process: [
      'Diagnose cooling & electrical faults',
      'Clean coils, filters, and drain line',
      'Check refrigerant pressure and refill',
      'Test performance and seal units',
    ],
  },
  {
    id: 'ac-installation',
    title: 'AC Installation',
    short:
      'Safe, brand-compliant installation and uninstallation for split and window ACs.',
    description:
      'Proper installation is the foundation of efficient cooling. Our team installs split, window, and inverter ACs with precision — correct bracket mounting, vacuum piping, secure electrical connections, and a full performance test before we leave. We also handle relocations and uninstallation.',
    image:
      'https://images.pexels.com/photos/5463575/pexels-photo-5463575.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: Wind,
    features: [
      'Split & window AC installation',
      'Bracket mounting & piping',
      'Vacuum and leak test',
      'Electrical safety check',
      'Uninstallation & relocation',
    ],
    issues: [
      'New AC requiring fitting',
      'Shifting AC to a new home',
      'Replacing an old unit',
      'Reinstalling after renovation',
    ],
    process: [
      'Survey site and finalize placement',
      'Mount brackets and run piping',
      'Connect electricals and vacuum line',
      'Test cooling and hand over',
    ],
  },
  {
    id: 'washing-machine',
    title: 'Washing Machine Repair',
    short:
      'Top-load, front-load, and semi-automatic repairs for all brands and models.',
    description:
      'From drum noise and drainage issues to motor and timer failures, our technicians repair every type of washing machine — top-load, front-load, semi-automatic, and fully automatic. We use genuine spare parts and back every repair with a service warranty.',
    image:
      'https://images.pexels.com/photos/4700400/pexels-photo-4700400.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: WashingMachine,
    features: [
      'Drum & bearing replacement',
      'Motor and timer repair',
      'Drainage and inlet valve fix',
      'Control panel and PCB repair',
      'Vibration and noise reduction',
    ],
    issues: [
      'Drum not spinning',
      'Water not draining',
      'Excessive vibration or noise',
      'Display or buttons not working',
      'Leaking water from base',
    ],
    process: [
      'Inspect drum, motor, and valves',
      'Identify faulty component',
      'Replace with genuine spare part',
      'Run test cycle and verify',
    ],
  },
  {
    id: 'tv',
    title: 'TV Repair',
    short:
      'LED, LCD, OLED, and QLED television repair for display, sound, and power issues.',
    description:
      'We repair all television types — LED, LCD, OLED, and QLED — covering display panels, backlight issues, sound problems, HDMI ports, and power supply boards. Our technicians carry common spares to complete most repairs on the spot.',
    image:
      'https://images.pexels.com/photos/12285888/pexels-photo-12285888.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: Tv,
    features: [
      'Display & panel repair',
      'Backlight and T-con board fix',
      'Sound and speaker repair',
      'HDMI and port replacement',
      'Power supply board repair',
    ],
    issues: [
      'No display or blank screen',
      'Horizontal or vertical lines',
      'No sound from speakers',
      'TV not switching on',
      'HDMI ports not detecting',
    ],
    process: [
      'Test display, sound, and power',
      'Isolate board or panel fault',
      'Repair or replace component',
      'Full picture and audio test',
    ],
  },
  {
    id: 'refrigerator',
    title: 'Refrigerator Repair',
    short:
      'Single-door, double-door, and side-by-side fridge cooling and compressor repair.',
    description:
      'A failing refrigerator can cost you in spoiled food. We quickly diagnose and fix cooling problems, compressor faults, gas leaks, thermostat issues, and defrost failures across single-door, double-door, and side-by-side models of every brand.',
    image:
      'https://images.pexels.com/photos/6593607/pexels-photo-6593607.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: Refrigerator,
    features: [
      'Compressor & gas refilling',
      'Thermostat and sensor repair',
      'Defrost timer and heater fix',
      'Cooling coil servicing',
      'Door gasket and hinge replacement',
    ],
    issues: [
      'Fridge not cooling',
      'Excess frost build-up',
      'Compressor constantly running',
      'Water pooling at the base',
      'Strange noises from unit',
    ],
    process: [
      'Check cooling and compressor',
      'Inspect gas pressure and leaks',
      'Repair or recharge system',
      'Verify temperature stabilization',
    ],
  },
  {
    id: 'microwave',
    title: 'Microwave Repair',
    short:
      'Convection, grill, and solo microwave repair for heating, magnetron, and spark issues.',
    description:
      'Microwave ovens are complex and unsafe to tamper with. Our trained technicians repair magnetron failures, spark issues, turntable motors, door switches, and control panels for solo, grill, and convection microwaves — with safety as the top priority.',
    image:
      'https://images.pexels.com/photos/6636288/pexels-photo-6636288.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: Microwave,
    features: [
      'Magnetron replacement',
      'Door switch & interlock repair',
      'Turntable motor fix',
      'Control panel and keypad repair',
      'High-voltage capacitor check',
    ],
    issues: [
      'Microwave not heating',
      'Sparks inside the cavity',
      'Turntable not rotating',
      'Buttons or panel unresponsive',
      'Door not closing properly',
    ],
    process: [
      'Test heating and high-voltage circuit',
      'Check magnetron and door switches',
      'Replace faulty component safely',
      'Verify safe heating operation',
    ],
  },
  {
    id: 'amc',
    title: 'AMC Services',
    short:
      'Annual Maintenance Contracts that keep all your appliances running year-round.',
    description:
      'Our Annual Maintenance Contracts cover scheduled inspections, preventive maintenance, priority support, and discounted repairs across all your home appliances. One contract, total peace of mind — no surprise repair bills.',
    image:
      'https://images.pexels.com/photos/32497161/pexels-photo-32497161.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: ShieldCheck,
    features: [
      'Scheduled preventive maintenance',
      'Priority same-day support',
      'Genuine spare parts at discount',
      'Multi-appliance coverage',
      'Emergency visit inclusion',
    ],
    issues: [
      'Frequent breakdowns',
      'Rising electricity bills',
      'No regular maintenance history',
      'Multiple appliances to manage',
    ],
    process: [
      'Choose a suitable AMC plan',
      'Schedule first inspection visit',
      'Receive preventive maintenance',
      'Priority support all year',
    ],
  },
];

export const getService = (id: string) =>
  SERVICES.find((s) => s.id === id);

export const TRUST_BADGES = [
  { label: 'Experienced Technicians', icon: BadgeCheck },
  { label: 'Same-Day Service', icon: Zap },
  { label: 'Genuine Spare Parts', icon: Package },
  { label: 'Customer Satisfaction', icon: Star },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Experienced Technicians',
    desc: 'A team of 25+ certified technicians with 15+ years of hands-on experience across all appliance brands.',
    icon: Users,
  },
  {
    title: 'Doorstep Service',
    desc: 'We come to your home, diagnose on the spot, and complete most repairs the same day — no hauling appliances.',
    icon: Home,
  },
  {
    title: 'Affordable Pricing',
    desc: 'Transparent, competitive pricing with no hidden charges. You approve every cost before we begin work.',
    icon: IndianRupee,
  },
  {
    title: 'Quick Response',
    desc: 'Book in minutes and get a technician at your door within hours. Emergency slots available daily.',
    icon: Zap,
  },
  {
    title: 'Genuine Spare Parts',
    desc: 'Only original, brand-approved spare parts — every part backed by a manufacturer warranty.',
    icon: Package,
  },
  {
    title: 'Transparent Pricing',
    desc: 'Detailed estimates before any work starts. No surprises, no upselling, no inflated bills.',
    icon: BadgeCheck,
  },
];

export const TESTIMONIALS = [
  {
    name: 'Rahul Deshmukh',
    location: 'Wakad, Pune',
    rating: 5,
    review:
      'My split AC stopped cooling in peak summer. DM Patil Enterprises sent a technician within two hours, refilled the gas, and cleaned the unit thoroughly. Excellent service and very fair pricing.',
  },
  {
    name: 'Sneha Kulkarni',
    location: 'Hinjewadi, Pune',
    rating: 5,
    review:
      'The washing machine drum was making a terrible noise. The technician diagnosed a bearing issue, replaced it with a genuine part, and now it runs silently. Highly professional team.',
  },
  {
    name: 'Amit Patil',
    location: 'Pimpri-Chinchwad',
    rating: 5,
    review:
      'Booked an AMC for my entire apartment — AC, fridge, and washing machine. The annual inspection caught a fridge issue early and saved me a big repair bill later. Worth every rupee.',
  },
  {
    name: 'Priya Sharma',
    location: 'Baner, Pune',
    rating: 5,
    review:
      'My LED TV had horizontal lines on the screen. I thought it was gone for good. The team repaired the T-con board at home and the display is perfect again. Very knowledgeable technicians.',
  },
  {
    name: 'Vikram Nimbalkar',
    location: 'Nigdi, Pune',
    rating: 5,
    review:
      'Refrigerator stopped cooling and all my food was spoiling. Called in the morning, technician arrived by noon, fixed the compressor issue. Saved the day. Will recommend to everyone.',
  },
  {
    name: 'Anjali Joshi',
    location: 'Chakan, Pune',
    rating: 5,
    review:
      'Microwave was sparking inside. I was scared to use it. The technician replaced the magnetron and waveguide, explained the cause, and now it works like new. Very honest and skilled.',
  },
];

export const SERVICE_AREAS = [
  { name: 'Pune', desc: 'Full city coverage including central and outer Pune.' },
  { name: 'Pimpri-Chinchwad', desc: 'Entire PCMC region with same-day slots.' },
  { name: 'Chakan', desc: 'Industrial and residential areas covered.' },
  { name: 'Talegaon', desc: 'Fast service across Talegaon and nearby.' },
  { name: 'Wakad', desc: 'Same-day doorstep service in Wakad.' },
  { name: 'Hinjewadi', desc: 'All phases of Hinjewadi covered.' },
  { name: 'Nigdi', desc: 'Quick response across Nigdi and Akurdi.' },
  { name: 'Ravet', desc: 'Doorstep repair across Ravet area.' },
  { name: 'Baner', desc: 'Same-day slots available in Baner & Balewadi.' },
];

export const FAQS = [
  {
    q: 'How quickly can a technician visit?',
    a: 'In most cases, we dispatch a technician within 2–4 hours of booking during working hours (8 AM – 9 PM). For emergency repairs, we offer priority same-day slots. You will receive a confirmation call with an estimated arrival time right after booking.',
  },
  {
    q: 'Do you provide doorstep service?',
    a: 'Yes. All our repairs and installations are performed at your home. Our technicians arrive with the tools and common spare parts needed to complete most jobs on the spot — you never have to transport your appliance anywhere.',
  },
  {
    q: 'Do you offer warranties?',
    a: 'Every repair comes with a service warranty of up to 90 days on workmanship, and all genuine spare parts carry the manufacturer warranty. If the same issue recurs within the warranty period, we fix it free of charge.',
  },
  {
    q: 'What appliances do you repair?',
    a: 'We service air conditioners (split, window, inverter), washing machines (top-load, front-load, semi-automatic), televisions (LED, LCD, OLED, QLED), refrigerators (single-door, double-door, side-by-side), and microwave ovens (solo, grill, convection) of all major brands.',
  },
  {
    q: 'What are AMC services?',
    a: 'An Annual Maintenance Contract (AMC) is a yearly plan that covers scheduled inspections, preventive maintenance, priority support, and discounted repairs for your appliances. It helps prevent breakdowns, extends appliance life, and saves you money on unexpected repair bills.',
  },
];

export const AMC_PLANS = [
  {
    name: 'Basic',
    price: 2499,
    period: '/year',
    tagline: 'Essential annual upkeep for single appliances',
    highlight: false,
    features: [
      'Annual inspection visit',
      'Basic cleaning & maintenance',
      'Performance check report',
      '1 appliance covered',
      'Standard response time',
    ],
    cta: 'Request Basic AMC',
  },
  {
    name: 'Standard',
    price: 4999,
    period: '/year',
    tagline: 'Preventive care with priority support',
    highlight: true,
    features: [
      '2 scheduled inspection visits',
      'Preventive maintenance',
      'Priority support & booking',
      'Up to 3 appliances covered',
      '15% discount on spare parts',
    ],
    cta: 'Request Standard AMC',
  },
  {
    name: 'Premium',
    price: 8999,
    period: '/year',
    tagline: 'Complete coverage with unlimited support',
    highlight: false,
    features: [
      'Unlimited support calls',
      'Emergency priority visits',
      'Up to 5 appliances covered',
      '25% discount on spare parts',
      'Free minor repairs included',
    ],
    cta: 'Request Premium AMC',
  },
];

export const AMC_COMPARISON = {
  features: [
    'Inspection visits',
    'Deep cleaning',
    'Performance checks',
    'Minor repairs',
    'Priority support',
    'Spare-part discount',
    'Emergency visits',
    'Appliances covered',
  ],
  rows: {
    Basic: ['1 / year', 'Basic', 'Yes', 'Not included', 'Standard', '—', '—', '1'],
    Standard: ['2 / year', 'Yes', 'Yes', 'Included', 'Priority', '15%', 'Paid', '3'],
    Premium: ['Unlimited', 'Yes', 'Yes', 'Free', 'Highest', '25%', 'Included', '5'],
  },
};

export const APPLIANCE_TYPES = [
  'Air Conditioner',
  'Washing Machine',
  'Television',
  'Refrigerator',
  'Microwave',
  'Other',
];

export const SERVICE_TYPES = [
  'Repair',
  'Installation',
  'Servicing / Cleaning',
  'AMC Enquiry',
  'Inspection',
];

export const CONTACT_ICONS = {
  phone: Phone,
  whatsapp: MessageCircle,
  email: Mail,
  address: MapPin,
  hours: Clock,
};
