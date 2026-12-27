export const ORG = {
  name: 'Odisha Students Code Community',
  shortName: 'OSCC',
  locationLabel: 'Odisha, India',
  githubOrg: 'Odisha-Students-Code-Community',
  githubUrl: 'https://github.com/Odisha-Students-Code-Community',
  connectInviteUrl:
    'https://github.com/Odisha-Students-Code-Community/Connect/issues/new?template=invitation.yml',
  proposeRepoUrl:
    'https://github.com/Odisha-Students-Code-Community/Odisha-Students-Code-Community.github.io/issues/new?template=project_proposal.yml',
  hostEventUrl:
    'https://github.com/Odisha-Students-Code-Community/Odisha-Students-Code-Community.github.io/issues/new?template=feature_request.yml&title=Event+Proposal%3A+',
  codeOfConductUrl:
    'https://github.com/Odisha-Students-Code-Community/.github/blob/main/CODE_OF_CONDUCT.md',
  cocReportUrl:
    'https://github.com/Odisha-Students-Code-Community/Connect/issues/new?title=Code+of+Conduct+Report',
  whatsappCommunity: 'https://chat.whatsapp.com/invite/OSCC',
  whatsappChannel: 'https://whatsapp.com/channel/OSCC',
  bluesky: 'https://bsky.app/profile/oscc.bsky.social',
  linkedin: 'https://www.linkedin.com/company/odisha-students-code-community/'
} as const;

export const NAV_ROUTES = [
  { to: '/', label: 'Home', short: 'Home' },
  { to: '/repos', label: 'Repos', short: 'Repos' },
  { to: '/contribute', label: 'Contribute', short: 'Guide' },
  { to: '/community', label: 'Community', short: 'Community' },
  { to: '/events', label: 'Events', short: 'Events' }
] as const;

export const ORG_TEAMS = [
  {
    name: 'core-maintainers',
    scope: 'Maintainers who review pull requests, triage issues, and keep repository standards consistent.'
  },
  {
    name: 'automation',
    scope: 'Maintains GitHub Actions workflows, the Connect onboarding bot, and CI checks.'
  },
  {
    name: 'contributors',
    scope: 'Every student who joins through the Connect Bot. Fork, branch, and open pull requests.'
  },
  {
    name: 'campus-leads',
    scope: 'Helps students get set up locally and runs study sprints across districts in Odisha.'
  }
] as const;

export const ODISHA_DISTRICTS = [
  'Angul',
  'Balangir',
  'Balasore',
  'Bargarh',
  'Bhadrak',
  'Boudh',
  'Cuttack',
  'Deogarh',
  'Dhenkanal',
  'Gajapati',
  'Ganjam',
  'Jagatsinghpur',
  'Jajpur',
  'Jharsuguda',
  'Kalahandi',
  'Kandhamal',
  'Kendrapara',
  'Kendujhar',
  'Khordha',
  'Koraput',
  'Malkangiri',
  'Mayurbhanj',
  'Nabarangpur',
  'Nayagarh',
  'Nuapada',
  'Puri',
  'Rayagada',
  'Sambalpur',
  'Subarnapur',
  'Sundargarh'
] as const;

export const VALUES = [
  {
    num: '1',
    title: 'Free and open',
    body: 'Every repository, review cycle, and learning resource stays free under permissive open-source licenses.'
  },
  {
    num: '2',
    title: 'Real code first',
    body: 'You learn more from reading a live codebase and fixing one real bug than from another slide deck.'
  },
  {
    num: '3',
    title: 'Safe for beginners',
    body: 'Main branches require review before merging, and member permissions default to read-only so you can test freely in forks.'
  },
  {
    num: '4',
    title: 'Open across Odisha',
    body: 'You do not need to be at a big city campus to participate. Students from all 30 districts are welcome.'
  }
] as const;
