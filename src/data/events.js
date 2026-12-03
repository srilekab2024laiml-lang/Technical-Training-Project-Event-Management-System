const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`

export const initialEvents = [
  {
    id: 'tech-symposium',
    name: 'Technical Symposium',
    category: 'Technical',
    date: '2026-12-18',
    time: '09:00',
    venue: 'Innovation Block · Main Auditorium',
    description: 'A full day of bold ideas, hands-on challenges and conversations with the next generation of technology leaders.',
    rules: ['Bring your college ID for check-in.', 'Participants should arrive 20 minutes before the event.', 'Follow instructions from the organizing team.'],
    capacity: 240,
    image: photo('photo-1516321318423-f06f85e504b3'),
    featured: true,
  },
  {
    id: 'hackathon',
    name: 'CodeSprint Hackathon',
    category: 'Technical',
    date: '2026-12-21',
    time: '08:30',
    venue: 'Technology Centre · Lab 3',
    description: 'Form a team, choose a real-world problem and build a working prototype in an energizing one-day sprint.',
    rules: ['Teams may have 2–4 students.', 'Bring your own laptop and charger.', 'Submit your project before the final presentation.'],
    capacity: 120,
    image: photo('photo-1519389950473-47ba0277781c'),
    featured: true,
  },
  {
    id: 'paper-presentation',
    name: 'Paper Presentation',
    category: 'Technical',
    date: '2026-12-23',
    time: '10:00',
    venue: 'Seminar Hall · Block B',
    description: 'Share your research, exchange perspectives and get thoughtful feedback from faculty and peers.',
    rules: ['One or two presenters per paper.', 'Presentation time is limited to 8 minutes.', 'Bring a copy of your slides on a USB drive.'],
    capacity: 80,
    image: photo('photo-1454165804606-c3d57bc86b40'),
    featured: false,
  },
  {
    id: 'coding-competition',
    name: 'Coding Competition',
    category: 'Technical',
    date: '2027-01-08',
    time: '14:00',
    venue: 'Computer Science Block · Lab 1',
    description: 'Race the clock through a set of algorithmic puzzles designed to reward clear thinking and clever code.',
    rules: ['Individual participation only.', 'Use only the languages listed at check-in.', 'Internet access is not allowed during the contest.'],
    capacity: 100,
    image: photo('photo-1515879218367-8466d910aaa4'),
    featured: false,
  },
  {
    id: 'quiz-competition',
    name: 'Campus Quiz Challenge',
    category: 'Non-Technical',
    date: '2027-01-12',
    time: '11:00',
    venue: 'Central Library · Discussion Room',
    description: 'Put your curiosity to the test in a lively quiz spanning science, culture, sport and everything in between.',
    rules: ['Teams may have up to 3 members.', 'The quizmaster’s decision is final.', 'Please be seated before the first round starts.'],
    capacity: 72,
    image: photo('photo-1516321318423-f06f85e504b3'),
    featured: false,
  },
  {
    id: 'cultural-fest',
    name: 'Varnam Cultural Fest',
    category: 'Cultural',
    date: '2027-01-19',
    time: '16:00',
    venue: 'Open Air Theatre',
    description: 'An evening of music, movement and imagination. Come share the stage and celebrate the spirit of campus.',
    rules: ['Student ID is required for entry.', 'Performers must check in at the green room.', 'Keep the venue welcoming and respectful for everyone.'],
    capacity: 500,
    image: photo('photo-1501386761578-eac5c94b800a'),
    featured: true,
  },
  {
    id: 'design-workshop',
    name: 'Design Thinking Workshop',
    category: 'Workshop',
    date: '2027-01-24',
    time: '09:30',
    venue: 'Innovation Hub · Studio 2',
    description: 'Learn to move from empathy to ideas with an interactive, beginner-friendly design thinking session.',
    rules: ['No prior design experience is needed.', 'Please bring a notebook.', 'Workshop materials will be provided at the venue.'],
    capacity: 60,
    image: photo('photo-1552664730-d307ca884978'),
    featured: false,
  },
]

export function getEvents() {
  const saved = localStorage.getItem('seec-events')
  if (!saved) {
    localStorage.setItem('seec-events', JSON.stringify(initialEvents))
    return initialEvents
  }
  try {
    return JSON.parse(saved)
  } catch {
    localStorage.setItem('seec-events', JSON.stringify(initialEvents))
    return initialEvents
  }
}

export function saveEvents(events) {
  localStorage.setItem('seec-events', JSON.stringify(events))
}

export function getRegistrations() {
  try {
    return JSON.parse(localStorage.getItem('seec-registrations') || '[]')
  } catch {
    return []
  }
}

export function saveRegistrations(registrations) {
  localStorage.setItem('seec-registrations', JSON.stringify(registrations))
}

export function formatDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
