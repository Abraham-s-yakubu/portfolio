import breachcheck from '../assets/breachcheck.webp'
import loancheck from '../assets/loancheck.webp'
import netlab from '../assets/netlab.webp'
import scambuster from '../assets/scambuster.webp'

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
    shot: breachcheck,
    alt: 'BreachCheck on a phone: a smiling padlock asks whether your password has leaked',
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
    shot: loancheck,
    alt: 'LoanCheck on a phone: a lender search with approved, unconfirmed and watchlist counts',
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
    shot: netlab,
    alt: 'NetLab NG on a phone: a list of networking lessons in unit one',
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
    shot: scambuster,
    alt: 'ScamBuster NG on a phone: the next lesson, WhatsApp, with a start button',
    accent: '#5fd68f',
    code: repo('scambuster-ng'),
    live: 'https://scambuster-ng.yakubu-s-abraham.workers.dev/',
  },
]
