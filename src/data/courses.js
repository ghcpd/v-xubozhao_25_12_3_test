const courses = [
  {
    id: 'mdc-mindset-masterclass',
    title: 'Million Dollar Mindset Masterclass',
    description:
      'Build resilient, high-performance habits and rewire your mindset to operate at millionaire levels of focus, energy, and clarity.',
    price: 499,
    duration: '6 weeks',
    level: 'Intermediate',
    tags: ['Mindset', 'Habits', 'Performance'],
    outcomes: [
      'Unlock a resilient, growth-focused mindset',
      'Establish a daily operating system for focus and energy',
      'Identify and remove limiting beliefs with practical tools',
    ],
    modules: [
      'Mindset Foundations & Assessment',
      'Designing your Daily Operating System',
      'Overcoming Limiting Beliefs',
      'Execution Discipline & Accountability',
      'Scaling Success & Sustaining Momentum',
    ],
    image: 'https://placehold.co/640x360/1b1f3b/ffffff?text=Mindset+Masterclass',
  },
  {
    id: 'mdc-high-ticket-sales',
    title: 'High-Ticket Offer & Sales Blueprint',
    description:
      'Design, position, and sell high-ticket offers with confidence using a proven, ethical sales framework.',
    price: 699,
    duration: '4 weeks',
    level: 'Advanced',
    tags: ['Sales', 'Offers', 'Positioning'],
    outcomes: [
      'Package your expertise into a high-ticket offer',
      'Create compelling positioning & messaging',
      'Lead confident, ethical sales conversations',
    ],
    modules: [
      'Offer Design & Differentiation',
      'Messaging that Converts',
      'Sales Call Mastery',
      'Objection Handling & Follow-up',
    ],
    image: 'https://placehold.co/640x360/123456/ffffff?text=High-Ticket+Sales',
  },
  {
    id: 'mdc-client-success-systems',
    title: 'Client Success Systems',
    description:
      'Deliver transformational outcomes at scale with systems for onboarding, accountability, and retention.',
    price: 399,
    duration: '3 weeks',
    level: 'Intermediate',
    tags: ['Systems', 'Client Success', 'Operations'],
    outcomes: [
      'Design a world-class onboarding experience',
      'Automate accountability and progress tracking',
      'Boost retention with success rituals and communities',
    ],
    modules: [
      'Onboarding Experience Design',
      'Accountability Systems & Automation',
      'Progress Tracking & Milestones',
      'Community & Retention Flywheels',
    ],
    image: 'https://placehold.co/640x360/0f172a/ffffff?text=Client+Success+Systems',
  },
]

export const courseMap = courses.reduce((map, course) => {
  map[course.id] = course
  return map
}, {})

export const getCourseById = (id) => courseMap[id]

export default courses
