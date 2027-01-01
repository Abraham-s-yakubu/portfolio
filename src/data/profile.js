// Edit this file to change the personal details on the site.
// A contact button only appears when its value is filled in.
export const profile = {
  name: 'Abraham S. Yakubu',
  github: 'https://github.com/Abraham-s-yakubu',
  email: '',
  linkedin: '',
}

// Each skill points at the work that shows it. Only list a project or repo that really uses it.
// `apps` are ids from projects.js, `repos` are GitHub repository names.
const allApps = ['breachcheck', 'loancheck', 'netlab', 'scambuster']
const web = (name, note) => ({ name, apps: allApps, note })
const taught = (name) => ({ name, apps: ['netlab'], note: 'NetLab NG, my course app, teaches this.' })
const studying = (name) => ({ name, note: 'Studying it now. Nothing to show yet.' })
const planned = (name) => ({ name, note: 'Part of my lab plan. Nothing to show yet.', lab: true })

export const skills = [
  {
    group: 'Apps',
    items: [
      web('React', 'All four apps are built with it, and so is this site.'),
      web('Vite', 'Builds all four apps and this site.'),
      web('Tailwind CSS', 'Styles all four apps.'),
      web('Installable web apps', 'All four can be added to a phone’s home screen.'),
      web('Cloudflare', 'All four apps have a Cloudflare setup.'),
    ],
  },
  {
    group: 'Back end',
    items: [
      { name: 'Python', repos: ['BlogNest', 'emergency-reporting-system', 'simple-blog', 'flask-basic-api'], note: 'My back-end language.' },
      { name: 'Django', repos: ['BlogNest', 'emergency-reporting-system', 'simple-blog'], note: 'Blogs and an incident reporting system.' },
      { name: 'Flask', repos: ['flask-basic-api'], note: 'A small API.' },
      { name: 'PostgreSQL', repos: ['BlogNest'], note: 'The database behind BlogNest.' },
      { name: 'FastAPI', note: 'I’ve worked with it, but have no public project to show yet.' },
      { name: 'Docker', note: 'No public project to show yet.' },
    ],
  },
  {
    group: 'Networking I’m studying',
    items: [
      taught('TCP/IP'),
      taught('Subnetting'),
      taught('DNS'),
      taught('DHCP'),
      taught('NAT'),
      taught('TLS'),
      planned('VLANs'),
      planned('OSPF'),
      planned('IPsec'),
      studying('BGP'),
    ],
  },
  {
    group: 'Lab tools I’m learning',
    items: [planned('pfSense'), planned('Wireshark'), planned('Wazuh'), studying('Nmap'), studying('Suricata'), studying('GNS3')],
  },
]

// The lab map. When you finish a part, set `built: true` and add a `link` to your write-up.
// x and y are the position on the map in percent; `path` lists the cables from the internet to it.
export const labNodes = [
  { id: 'internet', name: 'Internet', x: 50, y: 10, path: [], text: 'The untrusted side. The plan is to let in only what has a reason to be there.' },
  { id: 'firewall', name: 'Firewall', x: 50, y: 37, path: ['wan'], text: 'pfSense or FortiGate, splitting the network into WAN, LAN and DMZ zones.' },
  { id: 'dmz', name: 'DMZ server', x: 83, y: 37, path: ['wan', 'dmz'], text: 'Anything reachable from outside sits here, apart from the private network.' },
  { id: 'branch', name: 'Second site', x: 17, y: 37, path: ['wan', 'vpn'], text: 'A second network, joined to the first by a site-to-site IPsec VPN.' },
  { id: 'switch', name: 'Switch', x: 50, y: 64, path: ['wan', 'lan'], text: 'VLANs, routing between them, access lists, OSPF and port security, practised in Packet Tracer.' },
  { id: 'wazuh', name: 'Wazuh', x: 17, y: 64, path: ['wan', 'logs'], text: 'Collects the firewall logs and raises alerts for scans and password guessing.' },
  { id: 'capture', name: 'Wireshark', x: 50, y: 90, path: ['wan', 'lan', 'tap'], text: 'Written walkthroughs of packet captures: handshakes, odd DNS traffic and port scans.' },
  { id: 'scripts', name: 'Python', x: 83, y: 64, path: ['wan', 'lan', 'auto'], text: 'Scripts for subnet maths, reading logs and backing up device settings.' },
]

export const labCables = [
  { id: 'wan', from: 'internet', to: 'firewall' },
  { id: 'dmz', from: 'firewall', to: 'dmz' },
  { id: 'vpn', from: 'firewall', to: 'branch' },
  { id: 'lan', from: 'firewall', to: 'switch' },
  { id: 'logs', from: 'firewall', to: 'wazuh' },
  { id: 'tap', from: 'switch', to: 'capture' },
  { id: 'auto', from: 'switch', to: 'scripts' },
]
