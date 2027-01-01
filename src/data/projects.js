import breachcheck from '../assets/breachcheck.webp'
import loancheck from '../assets/loancheck.webp'
import netlab from '../assets/netlab.webp'
import scambuster from '../assets/scambuster.webp'
import breachcheck2 from '../assets/breachcheck-2.webp'
import breachcheck3 from '../assets/breachcheck-3.webp'
import loancheck2 from '../assets/loancheck-2.webp'
import loancheck3 from '../assets/loancheck-3.webp'
import netlab2 from '../assets/netlab-2.webp'
import netlab3 from '../assets/netlab-3.webp'
import scambuster2 from '../assets/scambuster-2.webp'
import scambuster3 from '../assets/scambuster-3.webp'

const repo = (name) => `https://github.com/Abraham-s-yakubu/${name}`

// Add a `live` address to show an "Open the app" button.
export const projects = [
  {
    id: 'breachcheck',
    name: 'BreachCheck',
    line: 'Check whether a password has leaked, without sending it anywhere.',
    about: 'A password check, an account lock-down list and a plan for when you get hacked, with no server behind it.',
    facts: [
      'Your password is hashed in the browser. Only 5 characters of that hash go to Have I Been Pwned.',
      'A content security policy blocks connections to any other server.',
      'Installs on a phone and opens without internet.',
    ],
    screens: [
      { src: breachcheck, label: 'Check', alt: 'BreachCheck: asking whether your password has leaked' },
      { src: breachcheck2, label: 'Lock-Down', alt: 'BreachCheck: a checklist for locking down your accounts' },
      { src: breachcheck3, label: 'Emergency', alt: 'BreachCheck: what to do after being hacked, one step at a time' },
    ],
    accent: '#ffc229',
    code: repo('breachcheck'),
    live: 'https://breachcheck.yakubu-s-abraham.workers.dev/',
  },
  {
    id: 'loancheck',
    name: 'LoanCheck',
    line: 'Check a Nigerian loan app against the FCCPC register before you borrow.',
    about: 'Some loan apps harass borrowers through their contacts. LoanCheck helps you look before you install, and complain if it has already started.',
    facts: [
      'Searches a copy of the approval list on your device, and forgives typos.',
      'Flags the permissions a lender is not allowed to ask for.',
      'Writes the complaint email to the FCCPC for you to send.',
    ],
    screens: [
      { src: loancheck, label: 'Verify', alt: 'LoanCheck: searching the list of lenders' },
      { src: loancheck2, label: 'Permissions', alt: 'LoanCheck: checking what a loan app asks for' },
      { src: loancheck3, label: 'Report', alt: 'LoanCheck: writing a harassment complaint' },
    ],
    accent: '#6f8cff',
    code: repo('loancheck'),
    live: 'https://loancheck.yakubu-s-abraham.workers.dev/',
  },
  {
    id: 'netlab',
    name: 'NetLab NG',
    line: 'Learn networking from zero, with lessons, drills and faults to fix.',
    about: 'A free course for beginners and for anyone preparing for CCNA or Network+ style exams.',
    facts: [
      '19 lessons that start from an everyday situation.',
      'Subnetting practice shows the working, and brings wrong answers back later.',
      'Works offline after the first visit and is gentle on mobile data.',
    ],
    screens: [
      { src: netlab, label: 'Learn', alt: 'NetLab NG: the list of networking lessons' },
      { src: netlab2, label: 'Practice', alt: 'NetLab NG: a subnetting question' },
      { src: netlab3, label: 'Tools', alt: 'NetLab NG: the subnet calculator' },
    ],
    accent: '#2dd4bf',
    code: repo('NetLab-NG'),
    live: 'https://netlab-ng.yakubu-s-abraham.workers.dev/',
  },
  {
    id: 'scambuster',
    name: 'ScamBuster NG',
    line: 'Practise spotting scam messages before a real one reaches you.',
    about: 'A simulator with realistic Nigerian WhatsApp, SMS, email, website and phone call scenarios.',
    facts: [
      '13 short lessons, from easy to tricky.',
      'Genuine messages are mixed in, so calling everything a scam does not win.',
      'Paste a message to see its warning signs. Nothing is uploaded.',
    ],
    screens: [
      { src: scambuster, label: 'Learn', alt: 'ScamBuster NG: the next lesson, ready to start' },
      { src: scambuster2, label: 'A lesson', alt: 'ScamBuster NG: deciding whether a WhatsApp message is a scam' },
      { src: scambuster3, label: 'Check', alt: 'ScamBuster NG: pasting a message to check it for warning signs' },
    ],
    accent: '#5fd68f',
    code: repo('scambuster-ng'),
    live: 'https://scambuster-ng.yakubu-s-abraham.workers.dev/',
  },
]
