// Route metadata drives navigation, page titles and the temporary page content.
// Dynamic links use sample identifiers unless the current route already supplies one.
export const pages = {
  home: {
    path: '/', title: 'SkillSwap',
    purpose: 'Find students who teach what you want to learn and share your own skills in return.',
    links: ['discover', 'dashboard'],
  },
  login: {
    path: '/login', title: 'Log in',
    purpose: 'Sign-in is not connected yet. Explore the workspace without an account or teaching evidence.',
    links: ['dashboard', 'register'],
  },
  register: {
    path: '/register', title: 'Create an account',
    purpose: 'Registration is in development. You can explore and learn without adding teaching skills or evidence.',
    links: ['discover', 'login'],
  },
  dashboard: {
    path: '/dashboard', title: 'Dashboard',
    purpose: 'This will bring together learning partners, upcoming sessions and your skill credit balance.',
    links: ['discover', 'sessions', 'credits'],
  },
  discover: {
    path: '/discover', title: 'Discover',
    purpose: 'Search by skill and explore what you could learn from another student and teach in return. Search is planned here.',
    links: ['student', 'connections'],
  },
  student: {
    path: '/students/:studentId', title: 'Student profile', parent: 'discover',
    purpose: 'This page will show shared skills, learning interests and any teaching evidence the student makes available.',
    links: ['discover', 'connections'],
  },
  profile: {
    path: '/me', title: 'My Profile',
    purpose: 'Manage your learning interests and teaching skills. Each skill needs qualifying evidence before you can teach it.',
    links: ['edit', 'settings'],
  },
  edit: {
    path: '/me/edit', title: 'Edit profile', parent: 'profile',
    purpose: 'Add a certificate, GitHub repository or completed project for each skill you want to teach. A portfolio is optional. Learning requires no evidence or tests.',
    links: ['profile', 'discover'],
  },
  connections: {
    path: '/connections', title: 'Connections',
    purpose: 'Review incoming requests, track sent requests and find your connected students here.',
    links: ['discover', 'messages'],
  },
  messages: {
    path: '/messages', title: 'Messages',
    purpose: 'This will be your conversation list. Preview the thread layout without sending any messages.',
    links: ['thread', 'connections'],
  },
  thread: {
    path: '/messages/:threadId', title: 'Conversation', parent: 'messages',
    purpose: 'A private conversation will appear here once messaging is connected.',
    links: ['messages', 'sessions'],
  },
  sessions: {
    path: '/sessions', title: 'Sessions',
    purpose: 'Keep track of upcoming and completed learning and teaching sessions.',
    links: ['booking', 'session'],
  },
  booking: {
    path: '/sessions/new', title: 'New session', parent: 'sessions',
    purpose: 'Plan a session with a learning partner. Scheduling is not connected yet.',
    links: ['discover', 'sessions'],
  },
  session: {
    path: '/sessions/:sessionId', title: 'Session details', parent: 'sessions',
    purpose: 'Session details will include the skill, participants, time and learning objectives.',
    links: ['room', 'feedback', 'sessions'],
  },
  feedback: {
    path: '/sessions/:sessionId/feedback', title: 'Session feedback', parent: 'sessions',
    purpose: 'Review a session and share feedback. Nothing is submitted in this preview.',
    links: ['session', 'sessions'],
  },
  credits: {
    path: '/credits', title: 'Skill Credits',
    purpose: 'Your balance and history of credits earned and spent will appear here.',
    links: ['sessions', 'dashboard'],
  },
  notifications: {
    path: '/notifications', title: 'Notifications',
    purpose: 'This will collect connection requests, session reminders and other updates.',
    links: ['connections', 'sessions'],
  },
  settings: {
    path: '/settings', title: 'Settings',
    purpose: 'This area will contain account, privacy and accessibility preferences.',
    links: ['profile', 'dashboard'],
  },
  room: {
    path: '/sessions/:sessionId/room', title: 'Classroom',
    purpose: 'This space is reserved for audio and video sessions. Your camera and microphone are off and no media access is requested.',
    links: ['session', 'sessions'],
  },
  missing: {
    path: '*', title: 'Page not found',
    purpose: 'This address does not match a SkillSwap page.',
    links: ['home', 'dashboard'],
  },
}

export const navigation = [
  'dashboard', 'discover', 'connections', 'messages', 'sessions',
  'credits', 'notifications', 'profile', 'settings',
]
