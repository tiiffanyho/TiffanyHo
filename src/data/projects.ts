import brimCover from '../components/images/projectImages/brim/brim-cover.avif'
import brimPreview from '../components/images/projectImages/brim/brim-preview.mp4'
import receiptJarsPreview from '../components/images/projectImages/receiptJars/receipt-preview.mp4'
import brimApp1 from '../components/images/projectImages/brim/brimApp1.avif'
import brimApp2 from '../components/images/projectImages/brim/brimApp2.avif'
import brimApp3 from '../components/images/projectImages/brim/brimApp3.avif'
import brimApp4 from '../components/images/projectImages/brim/brimApp4.avif'
import brimApp5 from '../components/images/projectImages/brim/brimApp5.avif'
import brimApp6 from '../components/images/projectImages/brim/brimApp6.avif'
import brimApp7 from '../components/images/projectImages/brim/brimApp7.avif'
import brimApp8 from '../components/images/projectImages/brim/brimApp8.avif'
import brimScreens from '../components/images/projectImages/brim/brimScreens.avif'
import brimLiveCamera from '../components/images/projectImages/brim/brimLiveCamera.avif'
import brimVision from '../components/images/projectImages/brim/brimVision.svg'
import coachStudio from '../components/images/projectImages/coachStudio/coachStudio.avif'
import coachStudio1 from '../components/images/projectImages/coachStudio/coachStudio1.avif'
import receiptJars from '../components/images/projectImages/receiptJars/receiptJars.avif'
import receiptJars1 from '../components/images/projectImages/receiptJars/receiptJars1.avif'
import receiptJars2 from '../components/images/projectImages/receiptJars/receiptJars2.avif'
import receiptJars3 from '../components/images/projectImages/receiptJars/receiptJars3.avif'
import studySphere1 from '../components/images/projectImages/studySphere/studySphere1.webp'
import studySphere2 from '../components/images/projectImages/studySphere/studySphere2.webp'
import studySphere3 from '../components/images/projectImages/studySphere/studySphere3.webp'
import studySphere4 from '../components/images/projectImages/studySphere/studySphere4.webp'
import studySphere5 from '../components/images/projectImages/studySphere/studySphere5.webp'
import studySphere6 from '../components/images/projectImages/studySphere/studySphere6.webp'
import studySphere7 from '../components/images/projectImages/studySphere/studySphere7.webp'
import studySphere8 from '../components/images/projectImages/studySphere/studySphere8.webp'
import studySphere9 from '../components/images/projectImages/studySphere/studySphere9.webp'
import studySphere10 from '../components/images/projectImages/studySphere/studySphere10.webp'
import studySphere11 from '../components/images/projectImages/studySphere/studySphere11.webp'
import studySphereDesign from '../components/images/projectImages/studySphere/studySphereDesign.webp'
import create from '../components/images/projectImages/createMarkham/create.avif'
import create1 from '../components/images/projectImages/createMarkham/create1.avif'
import rehably1 from '../components/images/projectImages/rehably/rehably1.avif'
import rehably2 from '../components/images/projectImages/rehably/rehably2.avif'
import rehably3 from '../components/images/projectImages/rehably/rehably3.avif'
import rehably4 from '../components/images/projectImages/rehably/rehably4.avif'
import rehably5 from '../components/images/projectImages/rehably/rehably5.avif'
import rehably6 from '../components/images/projectImages/rehably/rehably6.avif'
import rehably7 from '../components/images/projectImages/rehably/rehably7.avif'
import rehablyCover from '../components/images/projectImages/rehably/rehably-cover.avif'
import mfsnMap from '../components/images/projectImages/mfsn/farm-map.avif'
import mfsnFarmView from '../components/images/projectImages/mfsn/farm-view.avif'
import mfsnAdmin from '../components/images/projectImages/mfsn/farm-admin.avif'
import mfsnApproval from '../components/images/projectImages/mfsn/farm-approval.avif'
import mfsnAnnouncements from '../components/images/projectImages/mfsn/announcements.avif'
import mfsnLanding from '../components/images/projectImages/mfsn/landing.avif'
import recruitApplications from '../components/images/projectImages/recruitmentPlatform/applications.avif'
import recruitInvites from '../components/images/projectImages/recruitmentPlatform/interview-invites.avif'
import recruitSendInvites from '../components/images/projectImages/recruitmentPlatform/send-invites.avif'
import recruitTeam from '../components/images/projectImages/recruitmentPlatform/blueprint-team.avif'

export interface Project {
  name: string
  type?: 'app'          // use the phone-mockup template
  description?: string
  tags: string[]
  images?: string[]   // first image used as card thumbnail
  imageAlts?: string[]   // descriptions for screen readers, same order as images
  designImageAlts?: string[]   // same, for designImages
  video?: string
  preview?: string   // short silent clip that plays on the card when hovered
  inspiration?: string | string[]
  whatItDoes?: string | string[]
  howBuilt?: string | string[]
  builtWith?: string[]
  designImages?: string[]   // slideshow of design/component overview images (app template)
  link?: string
  github?: string
  devpost?: string
  figma?: string
}

export const projects: Project[] = [
  {
    name: 'Brim',
    type: 'app',
    github: 'https://github.com/tiiffanyho/brim',
    devpost: 'https://devpost.com/software/brim-2iphsr',
    figma: 'https://www.figma.com/design/QvRq9gAVd5BlCUtOB9cTwG/Brim-hat?node-id=0-1&p=f&t=GKNN95b1F6sOxjzP-0',
    description: 'A QNX-based Raspberry Pi wearable and companion iOS app that detect obstacles and people and speak directions, so blind and low-vision users can walk with confidence. Built at Hack Western 13 (MLH).',
    tags: ['C++17', 'QNX', 'TensorFlow Lite', 'iOS', 'React Native', 'Expo', 'TypeScript', 'Figma'],
    images: [brimCover, brimApp1, brimApp2, brimApp3, brimApp4, brimApp5, brimApp6, brimApp7, brimApp8],
    imageAlts: [
      'Brim cover: the bunny logo beside the app screen saying "Clear path ahead."',
      'Brim app welcome screen saying "Hi, I’m Brim."',
      'Setup screen asking you to turn on your hat and connect it',
      'Voice check screen asking "Can you hear me?" with a sample spoken alert',
      'Setup finished screen saying "You’re all set"',
      'Live alert screen saying "Chair ahead, move left."',
      'Settings for what Brim announces, with toggles and a speech-speed slider',
      'Live screen saying "Clear path ahead."',
      'Device health screen showing connection, battery and camera status',
    ],
    designImageAlts: [
      'Concept board "Brim, without limits" showing the hat and glasses and their sensors',
      'Overview of all the Brim app screens laid out together',
      'Live camera view with the obstacles Brim detected listed beside it',
    ],
    designImages: [brimVision, brimScreens, brimLiveCamera],
    video: 'https://www.youtube.com/watch?v=29WxZttRXc0',
    preview: brimPreview,
    whatItDoes: [
      'Detects obstacles and people in real time from a wearable camera and guides blind users through alerts on their iPhone.',
      'Prioritizes safety-critical alerts so the most urgent hazards always reach the user first.',
      'The iPhone app speaks every warning and direction in the phone\'s own voice ("Chair ahead, move right"), even with the phone locked in a pocket.',
      'Guided onboarding pairs the phone with the hat over local Wi-Fi using its address and a 6-digit PIN, then plays a test so users know they can hear Brim.',
      'A Live screen shows what Brim sees (obstacle, people, path) and the next step; Settings let users choose how much Brim does, sensitivity, alert timing, voice speed and volume, and check hat health.',
    ],
    howBuilt: [
      'C++17 pipeline on QNX running on a Raspberry Pi, with safety-prioritized alerts and non-blocking IPC.',
      'Cut on-device detection latency from 360 ms to 75 ms per frame using EfficientDet-Lite0 with XNNPACK.',
      'A watchdog process recovers the pipeline in 1.3 s if a component fails.',
      'iOS app: Expo / React Native in TypeScript, using expo-speech for spoken alerts that keep working on the lock screen, plus vibration for safety warnings.',
      'The app streams live events from the hat with automatic reconnects, a speech queue that puts safety alerts first, and settings that sync back to the hat.',
      'Designed the app in Figma first, then built it with React Native\'s own components and tested on a real iPhone with Release builds that need no laptop.',
      'Everything stays on the hat and phone: no cloud, no internet, no recording.',
    ],
  },
  {
    name: 'Mississippi Farm to School Network',
    link: 'https://mississippi-farm-to-school-network.vercel.app/farms',
    github: 'https://github.com/uwblueprint/mississippi-farm-to-school-network',
    description: 'A full-stack, mobile-friendly platform built with UW Blueprint for the Mississippi Farm to School Network, a statewide non-profit connecting schools with local farmers.',
    tags: ['SvelteKit', 'TypeScript', 'GraphQL', 'Express', 'Firebase', 'Firestore'],
    images: [mfsnLanding, mfsnMap, mfsnFarmView, mfsnApproval, mfsnAdmin, mfsnAnnouncements],
    imageAlts: [
      'Landing page with the network logo over a green farm field, and Farms and Farmer Login buttons',
      'Farm map: a searchable list of farms beside a map with colour-coded pins',
      'Farm detail panel with photo, address, contact info and products, next to the map',
      'Admin review of a new farm application with Approve and Request Changes buttons',
      'Admin farms table with search, export and add-farm controls',
      'Admin announcements calendar showing active, scheduled and expired announcements',
    ],
    inspiration:
      'Schools that want fresh, local food often get lost in procurement, and small farmers struggle to reach them. The Mississippi Farm to School Network wanted one place to bring the two together and strengthen local food systems across the state.',
    whatItDoes: [
      'Helps schools find local agricultural producers and navigate buying from them.',
      'Lets farmers create and manage farm profiles, with filters for distance, institution type, products and tags.',
      'Gives the network\'s admins tools to manage accounts, farmer submissions and programs.',
      'Promotes agricultural education while supporting local farmers and getting fresh food to students.',
    ],
  },
  {
    name: 'Blueprint Recruitment Platform',
    github: 'https://github.com/uwblueprint/recruitment-platform',
    description: 'UW Blueprint\'s internal tool for running its own recruitment, from reviewing applications to scheduling interviews.',
    tags: ['React', 'TypeScript', 'GraphQL', 'Node.js', 'Sequelize', 'PostgreSQL'],
    images: [recruitTeam, recruitApplications, recruitInvites, recruitSendInvites],
    imageAlts: [
      'UW Blueprint team photo in front of a large "blueprint" wordmark, tinted blue',
      'Design applications table with reviewer scores and review statuses',
      'Interview invites page grouping interviewer pairs with their interviewees',
      'Confirmation dialog for sending interview invite emails',
    ],
    inspiration:
      'Every term, UW Blueprint reviews a large wave of applications and runs interviews for them. The Internal Tools team is building a dedicated platform so reviewers and admins aren\'t juggling spreadsheets and messages to keep track of who is reviewing or interviewing whom.',
    whatItDoes: [
      'A personal homepage shows each signed-in member everything assigned to them, across Application Review, Interview Review and Interview Pairing, with status badges and links to each item.',
      'An interview invites page for admins groups interviewers with their interviewees, split into "Ready for Invite" and "Invites Sent" tabs.',
      'Expandable rows show interviewer avatars, availability, interviewees and roles, with search by interviewer name.',
    ],
  },
  {
    name: 'Coach Studio',
    github: 'https://github.com/tiiffanyho/personal-trainer',
    link: 'https://coach-studio-two.vercel.app',
    description: 'A desktop program builder for personal trainers and physios to plan strength and return-to-play programs, from weekly cycles down to every set, rep, and tempo.',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand', 'dnd-kit', 'Figma'],
    images: [coachStudio, coachStudio1],
    imageAlts: [
      'Coach Studio program builder in dark mode: exercise library, a day plan with sets, reps and tempo, and the selected exercise’s details',
      'Coach Studio program builder in light mode',
    ],
    inspiration:
      'My brother works as a physiotherapist, a personal trainer, and a hockey coach, and he was juggling all of those jobs, training plans, and clients across scattered spreadsheets and notes. I built Coach Studio to give him one place to organize everything, from an athlete\'s whole program down to every set and rep.',
    whatItDoes: [
      'Three-pane workspace: an exercise library, a session builder canvas, and an inspector for the selected exercise.',
      'Plans programs as weeks → days → tiers → exercises, with draft, published, and deload weeks.',
      'Drag exercises from the library into tiers and reorder them; supersets, per-set spreadsheets, and separate left/right targets with limb-symmetry tracking.',
      'Live session metrics: estimated duration from tempo and rest, tier and exercise counts, and volume load resolved against each athlete\'s estimated 1RM.',
      'Inspector covers tempo, prescription model (RPE, % 1RM, or velocity), a regression/progression chain with progress rules, and a clinical guardrail that flags pain and can auto-swap to a regression.',
      'A ⌘K Quick Insert palette, keyboard shortcuts, undo/redo, light and dark themes, and autosave.',
    ],
    howBuilt: [
      'Built from my Figma "Coach Studio & Program Builder" frames (dark and light) with Vite, React 19, and TypeScript.',
      'Tailwind CSS v4 with design tokens for both themes defined once in CSS; status colours also carry an icon or dot so they never rely on hue alone.',
      'Zustand store for app state, editing actions, undo/redo, and saving to localStorage.',
      'dnd-kit for dragging exercises from the library and reordering within the session canvas.',
      'Pure helper modules for session metrics (time under tension from tempo strings like "3-1-X-0"), search, and structure lookups.',
    ],
  },
  {
    name: 'Receipt Jars',
    github: 'https://github.com/tiiffanyho/ReceiptJars',
    devpost: 'https://devpost.com/software/receiptjars',
    description: 'AI budgeting tool that turns receipts into digital stickers for memory-keeping collages. Built at SheHacks 2026 (MLH).',
    tags: ['React', 'TypeScript', 'Vite', 'Zustand', 'Gemini API', 'Figma'],
    images: [receiptJars, receiptJars1, receiptJars2, receiptJars3],
    imageAlts: [
      'ReceiptJars title over a board of receipts, photos and stickers arranged into a collage',
      'Intro screen about finding meaning in small everyday purchases, beside receipt stickers',
      'Feature list: scans receipts, tracks spending, and turns receipts into stickers for collages',
      'Upload receipt and add photos screens, with smart tracking, budget tracking and collage features listed',
    ],
    video: 'https://www.youtube.com/watch?v=st5KmNxq5_c&t=1s',
    preview: receiptJarsPreview,
    inspiration:
      'I wanted a way to make budgeting feel personal and fun instead of stressful. Receipts hold little snapshots of daily life — that coffee before a big day, a grocery run with a friend — and I wanted to capture that.',
    whatItDoes:
      'ReceiptJars scans receipts and automatically categorizes purchases (groceries, gas, food, etc.), tracks spending, and transforms receipts into digital stickers. Users build collages from their sticker collection, mixing receipt stickers with photos, text, colors, and drawings to create memory capsules they can share.',
    howBuilt:
      [
        'Designed end-to-end in Figma, then built with React, TypeScript, and Vite.',
        'Uses the Gemini API to auto-extract purchase details (merchant, date, total, category, items) from uploaded receipts.',
        'Generates category-level spending breakdowns and AI-driven budgeting insights and advice.',
        'Zustand state management with a model fallback when the API rate limits.',
      ],
  },
  {
    name: 'Rehably',
    github: 'https://github.com/tiiffanyho/rehably',
    devpost: 'https://devpost.com/software/rehably',
    figma: 'https://www.figma.com/design/7X7bczaY0O6gDtwFbzUFof/Rehably?node-id=0-1&t=2bA1AOcMW5M1i3sM-1',
    description: 'A web-based rehabilitation companion for older adults managing chronic conditions at home.',
    tags: ['HTML/CSS', 'JS', 'Figma', 'MediaPipe', 'Python'],
    images: [rehablyCover, rehably1, rehably2, rehably3, rehably4, rehably5, rehably6, rehably7],
    imageAlts: [
      'Rehably screens laid out at an angle: the home page, condition pages and an exercise session',
      'Rehably home page, "Recovery, guided every step of the way", with how it works',
      'Arthritis page with recommended exercises',
      'Sit-to-stand session: a camera view of an older woman on a chair with pose-tracking points, beside a 3 of 10 reps counter',
      'Your Conditions page listing recovery programs',
      'Knee Replacement page with recommended exercises',
      'Stroke Recovery page with recommended exercises',
      'Hip Replacement page with recommended exercises and a safety note',
    ],
    inspiration:
      'We wanted older adults and people managing chronic conditions to take responsibility and accountability over their physical therapy at home. Clinical research shows that adherence drops when patients lack real-time feedback, so we set out to build a coach with measurable progress. The vision: make high quality rehab support as accessible as opening a browser.',
    whatItDoes: [
      'Rehably provides a web-based rehabilitation companion that guides users through condition-specific routines such as sit-to-stand and arthritis-friendly exercises.',
      'Tracks repetitions, sets, range-of-motion angles, and time-under-tension with real-time feedback.',
      'Generates session summaries and printable reports so patients can share progress with clinicians.',
      'Offers adaptive tips and encouragement to keep users motivated between in-person visits.',
    ],
    howBuilt: [
      'Front end: HTML, CSS, and vanilla JavaScript for lightweight, offline-friendly pages.',
      'Motion intelligence: WebGL and wasm-powered pose estimation to measure joint angles and count clean reps directly in the browser.',
      'Data handling: Client-side storage for quick session caching and structured exports for clinician review.',
      'Design system: Reusable components styled consistently via styles.css to keep the experience accessible and responsive.',
    ],
  },
  {
    name: 'StudySphere',
    type: 'app',
    github: 'https://github.com/tiiffanyho/StudySphere',
    designImages: [studySphereDesign],
    description: 'StudySphere is an iOS study companion app built to help students connect, share, manage, and optimize their study routines.',
    tags: ['Swift', 'XCode', 'SwiftUI', 'UIKit', 'Swift Playgrounds', 'Keynote', 'Figma'],
    images: [studySphere1, studySphere2, studySphere3, studySphere4, studySphere5, studySphere6, studySphere7, studySphere8, studySphere9, studySphere10, studySphere11],
    imageAlts: [
      'StudySphere welcome, log in and sign up screens side by side',
      'Welcome screen with log in and sign up buttons',
      'Log in screen',
      'Sign up screen',
      'Home screen with today’s tasks',
      'Home screen with study lists and progress',
      'Profile screen with account details and settings',
      'Whiteboard screen for sketching notes',
      'Study AI chat screen',
      'Calendar screen for July 2024 with upcoming events',
      'Messages screen with a list of conversations',
    ],
    designImageAlts: [
      'StudySphere design system: colour palette, type styles, screen flow and icons',
    ],
    inspiration: 'As a solo developer, I wanted older adults and students managing their own health to feel genuinely supported at home — not just handed a PDF of exercises and left to figure it out. Clinical research shows that adherence drops sharply without real-time feedback, so I set out to build a one-person-built coach with measurable progress baked in. The vision: make high-quality rehab support as accessible as opening a browser, without a clinical team required on the other end.',
    whatItDoes: [
      'Rehably provides a web-based rehabilitation companion that guides users through condition-specific routines such as sit-to-stand and arthritis-friendly exercises.',
      'Tracks repetitions, sets, range-of-motion angles, and time-under-tension with real-time feedback.',
      'Generates session summaries and printable reports so patients can share progress with clinicians.',
      'Offers adaptive tips and encouragement to keep users motivated between in-person visits.',
    ],
    howBuilt: [
      'Designed, developed, and shipped entirely by one developer — from motion intelligence architecture to accessible UI.',
      'Front end: HTML, CSS, and vanilla JavaScript for lightweight, offline-friendly pages with no framework overhead.',
      'Motion intelligence: WebGL and wasm-powered pose estimation to measure joint angles and count clean reps directly in the browser.',
      'Data handling: Client-side storage for quick session caching and structured exports for clinician review.',
      'Design system: Reusable components styled consistently via styles.css to keep the experience accessible and responsive across devices.',
    ],
  },
  {
    name: 'CREATE Markham',
    description: 'The official website for CREATE Markham, a youth-led non-profit council promoting change and leadership in the GTA community.',
    tags: ['Branding', 'Web', 'Javascript', 'CSS', 'Typescript', 'Figma', 'React'],
    github: 'https://github.com/CREATE-Conference/create-website',
    link: 'https://www.createmarkham.ca/',
    images: [create, create1],
    imageAlts: [
      'CREATE Markham participants in matching hoodies, gathered for a group photo in a lodge',
      'CREATE Markham website home page with photos from the conference',
    ],
    inspiration: "CREATE Markham needed a digital home that reflected its mission of youth empowerment and community engagement. The goal was to build a clean, modern site that could showcase the council's initiatives, events, and members while being easy to maintain and scale as the organization grows.",
    whatItDoes: [
      "Serves as the public-facing platform for CREATE Markham, introducing the council's mission, values, and team to the community.",
      "Highlights upcoming events, initiatives, and opportunities for youth to get involved.",
      "Provides a central hub for council announcements and updates.",
      "Delivers a responsive, accessible experience across desktop and mobile devices.",
    ],
    howBuilt: [
      "Front end: ReactJS with TypeScript for a component-based, type-safe architecture that scales with the council's needs.",
      "Styling: Custom CSS for a consistent, branded visual identity aligned with CREATE Markham's design language.",
      "Tooling: Developed in Visual Studio with a modern development workflow for efficient collaboration across the team.",
      "Structure: Modular React components to keep pages maintainable and easy to update between council terms.",
    ],
  },
]
