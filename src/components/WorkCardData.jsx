import craftTen from '../assets/craft-ten.webp'
import nedlis from '../assets/nedlis.webp'
import ntcc from '../assets/ntcc.webp'
import settleEazzy from '../assets/settleeazzy.webp'
import sidan from '../assets/sidan.webp'

// Add new projects here. The one marked `featured: true` is shown large.
// `stack` completes the sentence "Built with ..." and only shows on the Projects page.
// `linkText` is optional and defaults to "View code".
const ProjectCardData = [
  {
    featured: true,
    imgsrc: craftTen,
    alt: 'Craft-Ten home page, with a search for trusted artisans by service and city',
    title: 'Craft-Ten artisan marketplace',
    text: 'A place to find and book skilled artisans across Ghana, from plumbers and electricians to barbers and painters. Customers compare reviews and prices, chat before they book, and pay by mobile money when the job is done.',
    stack: 'Elixir (Phoenix) on the backend, and Next.js on the frontend',
    view: 'https://www.craft-ten.com/',
    linkText: 'Visit Craft-Ten',
  },
  {
    imgsrc: nedlis,
    title: 'NEDLIS, national laboratory system',
    text: 'A national system that laboratories use to handle telehealth test requests, with each request going to the lab nearest the patient. Built for my employer.',
    stack: 'Python (FastAPI) on the backend, and React.js on the frontend',
    view: 'https://lab.healthker.com/dashboard',
    linkText: 'Open live system',
  },
  {
    imgsrc: ntcc,
    title: 'NTCC, national telehealth command centre',
    text: 'A national system for the Ghana Health Service that routes patient calls, coordinates on-duty clinicians and monitors telehealth sessions across all sixteen regions. Built for my employer.',
    stack: 'Elixir (Phoenix) on the backend, and LiveView on the frontend',
    view: 'https://ntcc.healthker.com/',
    linkText: 'Open live system',
  },
  {
    imgsrc: settleEazzy,
    title: 'SettleEazzy property rentals',
    text: 'A property platform in Ghana for finding verified rentals, requesting viewings and booking move-in services. It serves tenants, agents and landlords.',
    stack: 'Laravel on the backend, and Next.js on the frontend',
    view: 'https://settleeazzygh.com/',
    linkText: 'Visit SettleEazzy',
  },
  {
    imgsrc: sidan,
    title: 'Construction management system',
    text: 'A platform for Sidan Associates & Partners to run their construction projects, with task tracking, real-time updates, document management, daily reports and site attendance.',
    stack: 'Laravel and Tailwind CSS',
    view: 'https://www.admin.sidanassociates.com/',
    linkText: 'Open live system',
  },
]

export default ProjectCardData
