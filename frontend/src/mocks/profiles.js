// Fictional, in-memory examples. These records are independent of registration.
export const sampleAccount = { id: 'account-demo', email: 'learner@example.org' }

export const initialProfile = {
  id: 'profile-demo',
  fullName: 'Avery Reed',
  username: 'avery',
  photo: null,
  bio: 'I’m learning how to turn sketches into accessible web interfaces.',
  location: '',
  timeZone: '',
  college: '',
  department: '',
  degree: '',
  year: '',
  github: '',
  linkedin: '',
  portfolio: '',
  teaching: [
    { id: 'teach-demo', name: 'Illustration', proficiency: 'Intermediate', description: 'Drawing with ink and watercolour.', evidence: [] },
  ],
  learning: [
    { id: 'learn-demo', name: 'Web design', goal: 'Build a responsive portfolio.' },
  ],
  learningAvailability: '',
  teachingAvailability: '',
  visibility: 'Not selected',
}

// Only public presentation fields belong here. Never spread the editable profile into this list.
export const publicStudents = [
  {
    id: 'sample-student', fullName: 'Mira Ellis', username: 'mira',
    college: 'Northbridge College', department: 'Design', degree: 'Visual Communication', year: 'Year 2',
    bio: 'I enjoy making maps and illustrations that help students find their way around campus.',
    portfolio: 'https://example.org/',
    teaching: [{
      id: 'design-1', name: 'Visual design', proficiency: 'Intermediate',
      description: 'Layout, colour and visual hierarchy for maps.',
      evidence: [{ id: 'map-project', kind: 'project', title: 'Campus wayfinding map', audience: 'public' }],
    }],
    learning: [{ id: 'learn-1', name: 'Spanish', goal: 'Practice everyday conversation.' }],
  },
  {
    id: '42', fullName: 'Rowan Lee', username: 'rowan',
    college: 'Westfield Institute', department: 'Computing', degree: 'Computer Science', year: 'Year 3',
    bio: 'I like building small tools to make studying easier.',
    teaching: [{
      id: 'python-1', name: 'Python', proficiency: 'Intermediate', description: 'Working with CSV files.',
      evidence: [{ id: 'python-cert', kind: 'certificate', title: 'Python fundamentals', audience: 'public' }],
    }],
    learning: [{ id: 'learn-2', name: 'Drawing', goal: '' }],
  },
]
