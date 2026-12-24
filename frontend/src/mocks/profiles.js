// Fictional, in-memory examples. These records are independent of registration.
export const sampleAccount = import.meta.env.DEV ? { id: 'account-demo', email: 'learner@example.org' } : { email: '' }

const emptyProfile = {
  fullName: '',
  username: '',
  photo: null,
  bio: '',
  location: '',
  timeZone: '',
  college: '',
  department: '',
  degree: '',
  year: '',
  github: '',
  linkedin: '',
  portfolio: '',
  teaching: [],
  learning: [],
  learningAvailability: '',
  teachingAvailability: '',
  visibility: 'Not selected',
}

function sampleProject(skillId, skillKey) {
  return [{ id: skillId + '-project', skillId, skillKey, kind: 'project', audience: 'public',
    title: 'Sample ' + skillKey + ' project', description: 'Fictional student exercise for the development preview.',
    url: 'https://example.org/#' + skillId }]
}

export const initialProfile = import.meta.env.DEV ? {
  ...emptyProfile,
  id: 'profile-demo',
  fullName: 'Avery Reed',
  username: 'avery',
  bio: 'I’m learning how to turn sketches into accessible web interfaces.',
  teaching: [
    { id: 'teach-demo', name: 'Illustration', proficiency: 'Intermediate', description: 'Drawing with ink and watercolour.', evidence: sampleProject('teach-demo', 'illustration') },
  ],
  learning: [
    { id: 'learn-demo', name: 'Web design', goal: 'Build a responsive portfolio.' },
  ],
} : emptyProfile

// Only public presentation fields belong here. Never spread the editable profile into this list.
export const publicStudents = import.meta.env.DEV ? [
  {
    id: 'fern', fullName: 'Fern Patel', username: 'fern',
    teaching: [{ id: 'web', name: 'Web design', evidence: sampleProject('web', 'web design'), proficiency: 'Intermediate' }],
    learning: [{ id: 'art', name: 'Illustration' }, { id: 'code', name: 'Python' }],
  },
  {
    id: 'jules', fullName: 'Jules Chen', username: 'jules',
    college: 'Northbridge College', bio: 'Exploring typography and layout.',
    teaching: [{ id: 'layout', name: 'Web design', evidence: sampleProject('layout', 'web design'), proficiency: 'Intermediate' },
      { id: 'type', name: 'Calligraphy', evidence: [{ id: 'gallery', skillId: 'type', skillKey: 'calligraphy',
        kind: 'portfolio', title: 'Fictional gallery', audience: 'public', url: 'https://example.org/#gallery' }] },
      { id: 'draft', name: 'Sketching', evidence: [] }],
    learning: [],
  },
  {
    id: 'sam', fullName: 'Sam Bell', username: 'sam', teaching: [],
    learning: [{ id: 'ink', name: 'Illustration' }],
  },
  {
    id: 'sample-student', fullName: 'Mira Ellis', username: 'mira',
    college: 'Northbridge College', department: 'Design', degree: 'Visual Communication', year: 'Year 2',
    bio: 'I enjoy making maps and illustrations that help students find their way around campus.',
    portfolio: 'https://example.org/',
    teaching: [{
      id: 'design-1', name: 'Visual design', proficiency: 'Intermediate',
      description: 'Layout, colour and visual hierarchy for maps.',
      evidence: [
        { id: 'map-project', skillId: 'design-1', skillKey: 'visual design', kind: 'project', title: 'Campus wayfinding map', audience: 'public',
          description: 'Sample navigation design for new students.', technologies: 'SVG', url: 'https://example.org/#map' },
        { id: 'map-gallery', skillId: 'design-1', skillKey: 'visual design', kind: 'portfolio', title: 'Map sketches', audience: 'public',
          description: 'Fictional portfolio example.', url: 'https://example.org/#gallery' },
      ],
    }],
    learning: [{ id: 'learn-1', name: 'Spanish', goal: 'Practice everyday conversation.' }],
  },
  {
    id: '42', fullName: 'Rowan Lee', username: 'rowan',
    college: 'Westfield Institute', department: 'Computing', degree: 'Computer Science', year: 'Year 3',
    bio: 'I like building small tools to make studying easier.',
    teaching: [{
      id: 'python-1', name: 'Python', proficiency: 'Intermediate', description: 'Working with CSV files.',
      evidence: [
        { id: 'python-cert', skillId: 'python-1', skillKey: 'python', kind: 'certificate', title: 'Python fundamentals', audience: 'public',
          issuer: 'Sample Learning Lab', description: 'Incomplete sample without a certificate attachment.' },
        { id: 'python-repo', skillId: 'python-1', skillKey: 'python', kind: 'repository', title: 'Repository link example', audience: 'public',
          url: 'https://github.com/octocat/Hello-World', description: 'Example link only. The fictional student does not claim authorship.' },
      ],
    }],
    learning: [{ id: 'learn-2', name: 'Drawing', goal: '' }],
  },
] : []
