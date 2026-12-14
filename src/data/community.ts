import shsmLogo from '../components/images/logos/shsmIcon.webp'
import createLogo from '../components/images/logos/createIcon.webp'
import rougeCampsLogo from '../components/images/logos/rougeCampsIcon.webp'
import abDanceLogo from '../components/images/logos/abDanceIcon.webp'
import allianceTkdLogo from '../components/images/logos/allianceTkdIcon.webp'
import uwcsaLogo from '../components/images/logos/uwcsaIcon.webp'

export interface CommunityItem {
  role: string
  org: string
  location: string
  date: string
  logo?: string
}

export const community: CommunityItem[] = [
  {
    role: 'Director of Sponsorships',
    org: 'UW Chinese Student Association (UWCSA)',
    location: 'Waterloo, ON',
    date: 'Jan 2026 - Present',
    logo: uwcsaLogo,
  },
  {
    role: 'Executive Technology Chairperson',
    org: 'CREATE Markham · Non-profit Organization',
    location: 'Greater Toronto Area, ON',
    date: 'Jul 2022 - Aug 2025',
    logo: createLogo,
  },
  {
    role: 'Information and Communications Technology Sector Executive',
    org: 'Specialist High Skills Major Council',
    location: 'Markham, ON',
    date: 'Jun 2023 - Jun 2025',
    logo: shsmLogo,
  },
  {
    role: 'Camp Counsellor',
    org: 'Rouge Camps',
    location: 'Greater Toronto Area, ON',
    date: 'Summer 2024',
    logo: rougeCampsLogo,
  },
  {
    role: 'Camp Counsellor',
    org: 'Alliance Taekwondo',
    location: 'Richmond Hill, ON',
    date: 'Jul 2024',
    logo: allianceTkdLogo,
  },
  {
    role: 'Dance Teacher Assistant & Summer camp Counsellor',
    org: 'A.B Dance',
    location: 'Markham, ON',
    date: 'Jul 2022 - Jun 2023',
    logo: abDanceLogo,
  }
]
