import textnow from '../components/images/logos/textnowIcon.webp'
import lucullus from '../components/images/logos/lucullusIcon.webp'
import cec from '../components/images/logos/CECIcon.webp'
import richmedia from '../components/images/logos/richmediaIcon.webp'
import lakeridge from '../components/images/logos/skiLakeridgeIcon.webp'
import uwblueprint from '../components/images/logos/uwblueprintIcon.webp'

export interface ExperienceItem {
  date: string
  role: string
  company: string
  description: string | string[]  // single string or array of bullet points
  logo?: string
  logoSize?: number
  links?: { label: string; url: string }[]
}

export const experiences: ExperienceItem[] = [
  {
    date: 'Sep 2026 - Present',
    role: 'Software Engineer',
    company: 'Rich Media · Toronto, ON',
    logo: richmedia,
    logoSize: 100,
    description: [
      'Developed client-facing tools for 5 leading financial institutions across banking, wealth management, and insurance',
      'Refactored an investor profile questionnaire (AngularJS, SCSS) to ReactJS for 14 new ETFs and policy statements, rebuilding their styling while ensuring PDFs and sites are accessible and follow WCAG AA',
      "Built a white-label annuity calculator from the client's Excel models, adding interactive charts and graphics",
      'Built a life insurance calculator, iterating with the client through testing and feedback to refine features',
    ],
  },
  {
    date: 'May 2026 - Present',
    role: 'Software Developer',
    company: 'UW Blueprint · Non-Profit Organization',
    logo: uwblueprint,
    links: [
      { label: 'UW Blueprint', url: 'https://uwblueprint.org' },
      { label: 'Mississippi Farm to School Network', url: 'https://github.com/uwblueprint/mississippi-farm-to-school-network' },
      { label: 'Recruitment Platform', url: 'https://github.com/uwblueprint/recruitment-platform' },
    ],
    description: [
      'Developing a SvelteKit/GraphQL app for the Mississippi Farm to School Network organization',
      'Implemented Firebase role-based auth with verified-domain sign-up, role-change protection, and verification emails',
      'Designed, implemented, and tested mobile views for Mapbox, admin, farmer, and educator flows',
      'Built and shipped a recruitment platform (React, TypeScript) used by 150+ members to manage 500+ applicants',
    ],
  },
  {
    date: 'Jan 2026 - Apr 2026',
    role: 'iOS Software Engineer',
    company: 'TextNow · Internship',
    logo: textnow,
    description: [
      'Shipped a scrollable rewarded-ad feature in Swift on the ads team, touching every ad surface across a free, ad-supported app with 10M+ users and a 4.8-star rating, lifting rewarded-ad engagement by 23%',
      'Shipped new ad designs behind feature flags for gradual rollout, validating each through TestFlight builds and testfests across physical iOS devices to catch device-specific regressions before production',
      'Diagnosed and resolved production crashes and app hangs flagged by Datadog spikes following new releases, reducing ad-surface crash rate by 41% and improving release stability',
    ],
  },
  {
    date: 'Nov 2024 - Dec 2025',
    role: 'Software Engineer (POS Systems)',
    company: 'Pospify · Part-time',
    description: [
      'Built and maintained POS software deployed across 5 small businesses, handling transactions and inventory workflows with integrated receipt printers and card readers for end-to-end payment processing',
      'Integrated TD Merchant Solutions payment terminals with the POS via semi-integrated terminal protocols',
    ],
  },
  {
    date: 'Sep 2023 - Nov 2024',
    role: 'Team Lead Barista and Cashier',
    company: 'Lucullus Bakery · Part-time & Full-time',
    logo: lucullus,
    logoSize: 108,
    description: [
      'Ensured customer satisfaction through attentive service and resolution of issues for customer satisfaction',
      'Prepared drinks and food in busy conditions, while ensuring quality and an organized workspace',
      'Trained new employees and taught them safety regulations, workplace standards, and use of machines and systems',
      'Collaborated with co-workers to maintain a positive team dynamic at 3 different store locations',
    ],
  },
  {
    date: 'Jan 2024 - Jun 2024',
    role: 'Software Developer (iOS)',
    company: 'Apple & Career Education Council · Co-op',
    logo: cec,
    logoSize: 80,
    description: [
      'Designed and shipped Study Sphere, an iOS study app built in Swift meant to connect students in universities',
      'Earned Apple Certification in App Development with Swift through self-directed coursework in Xcode',
    ],
  },
  {
    date: 'Nov 2023 - Mar 2024',
    role: 'Lift Operator',
    company: 'Lakeridge Ski Resort · Contract Part-time',
    logo: lakeridge,
    logoSize: 88,
    description: [
      'Operated ski lifts on-site in Ontario, helping guests load and unload safely and keeping lines moving on busy days',
      'Delivered friendly customer service to skiers and snowboarders, and followed WHMIS and resort safety procedures',
    ],
  },
  {
    date: 'Jun 2023 - Aug 2023',
    role: 'Administrative Office Specialist',
    company: 'Comcraft Canada Limited · Permanent Part-time',
    description: [
      'Provided day-to-day administrative support on-site at the North York, Ontario office',
      'Scanned, digitized, and organized company files and records so documents were easy to find',
      'Kept physical and digital filing systems up to date and helped with general office tasks as needed',
    ],
  },
]
