import { skillKey } from './profile/profileModel.js'
import { publicTeaching } from './profile/evidenceModel.js'

function skills(list) {
  const unique = new Map()
  for (const skill of list ?? []) {
    const key = skillKey(skill.name ?? '')
    if (key && !unique.has(key)) unique.set(key, skill.name.trim())
  }
  return unique
}

function intersection(source, target) {
  return [...source].filter(([key]) => target.has(key)).map(([, name]) => name)
}

// Evidence supports a potential match. Only the backend can authorize teaching.
export function match(current, candidate) {
  return compare(publicTeaching(current), current.learning, publicTeaching(candidate), candidate.learning)
}

function compare(mine, myLearning, theirs, theirLearning) {
  const learn = intersection(skills(theirs), skills(myLearning))
  const teach = intersection(skills(mine), skills(theirLearning))
  const type = learn.length && teach.length ? 'both' : learn.length ? 'learn' : teach.length ? 'teach' : 'none'
  const reasons = []
  if (type === 'both') reasons.push('Potential complementary match.')
  if (learn.length) reasons.push('You could learn ' + learn.join(', ') + ' from them.')
  if (teach.length) reasons.push('They could learn ' + teach.join(', ') + ' from you.')
  return { learn, teach, type, explanation: reasons.join(' ') || 'No potential match yet.' }
}

export function catalogue(current, students) {
  const mine = publicTeaching(current)
  return students.filter(student => current.id == null || String(student.id) !== String(current.id))
    .map(student => {
      const offers = publicTeaching(student)
      const { id, fullName, college, department, degree, year, bio } = student
      return {
        id, fullName, academic: [college, department, degree, year].filter(Boolean).join(' · '), bio,
        teaching: [...skills(offers).values()],
        learning: [...skills(student.learning).values()],
        shared: offers.reduce((count, skill) => count + skill.evidence.length, 0),
        ...compare(mine, current.learning, offers, student.learning),
      }
    })
}

export function discover(records, { query = '', teaching, learning, type, sort } = {}) {
  const term = skillKey(query)
  return records.filter(student =>
    (!type || student.type === type) &&
    (!teaching || student.teaching.some(name => skillKey(name) === teaching)) &&
    (!learning || student.learning.some(name => skillKey(name) === learning)) &&
    [student.fullName, ...student.teaching, ...student.learning].some(name => skillKey(name).includes(term))
  ).sort((a, b) => {
    const group = sort === 'both' ? Number(b.type === 'both') - Number(a.type === 'both') : 0
    return group || a.fullName.localeCompare(b.fullName) * (sort === 'desc' ? -1 : 1)
  })
}
