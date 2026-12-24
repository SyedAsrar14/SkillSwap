import test from 'node:test'
import { build } from 'vite'
import assert from 'node:assert/strict'
import { catalogue, discover, match } from '../src/features/discovery.js'
import { draftEvidence, evidenceStatus, publicTeaching, meetsRequirements } from '../src/features/profile/evidenceModel.js'

function offer(name, id = name) {
  const skill = { name, id }
  const item = { id: 'work', kind: 'project', audience: 'public', title: 'Example',
    url: 'https://example.org/', description: 'Sample exercise' }
  return { ...skill, evidence: [draftEvidence(item, skill)] }
}

const current = { id: '1', teaching: [offer('Ink')], learning: [{ name: 'Web design' }, { name: 'Python' }] }
const teaching = [offer(' WEB  design '), offer('web design'), offer('Python')]
const learning = [{ name: 'ink' }]

test('multiple complementary interests normalize and deduplicate without mutation', () => {
  const candidate = { teaching, learning }
  const before = globalThis.structuredClone([current, candidate])
  const result = match(current, candidate)
  assert.equal(result.type, 'both')
  assert.deepEqual(result.learn, ['WEB  design', 'Python'])
  assert.deepEqual(result.teach, ['Ink'])
  assert.match(result.explanation, /Python/)
  assert.deepEqual([current, candidate], before)
})

test('one-way interests, missing lists and exact names', () => {
  assert.equal(match(current, { teaching }).type, 'learn')
  assert.equal(match(current, { learning }).type, 'teach')
  assert.equal(match({}, { teaching: [] }).type, 'none')
  assert.equal(match({ learning: [{ name: 'JS' }] }, { teaching: [offer('JavaScript')] }).type, 'none')
})

test('public summary excludes self and private fields, incomplete evidence grants no offer', () => {
  const item = { id: 'a', kind: 'project', title: 'Example', skillId: 's', audience: 'public', attachmentKey: 'secret' }
  const skill = { id: 's', name: 'Python', evidence: [item, { ...item, id: 'b', audience: 'private', title: 'secret' }] }
  const candidate = { id: '2', fullName: 'Lee', email: 'secret', teaching: [skill] }
  const records = catalogue(current, [current, candidate])
  assert.equal(records.length, 1)
  assert.equal(records[0].shared, 0)
  assert.equal(evidenceStatus(skill), 'Evidence incomplete')
  assert.deepEqual(records[0].teaching, [])
  assert.doesNotMatch(JSON.stringify(records), /secret/)
})

test('filters intersect and sorting leaves catalogue unchanged', () => {
  const records = catalogue(current, [{ fullName: 'Zoe', teaching, learning }, { fullName: 'Amy', teaching }])
  assert.equal(discover(records)[0].fullName, 'Amy')
  assert.equal(discover(records, { sort: 'both' })[0].fullName, 'Zoe')
  assert.equal(discover(records, { query: ' WEB   DESIGN ', teaching: 'python', learning: 'ink', type: 'both' }).length, 1)
  assert.deepEqual(discover(records, { query: 'amy', type: 'both' }), [])
  assert.equal(records[0].fullName, 'Zoe')
})

test('each teaching direction requires its own evidence, even for reciprocal interests', () => {
  const draft = { name: 'Python', id: 'p', evidence: [] }
  const candidate = { teaching: [draft], learning }
  const owner = { ...current, teaching: [{ id: 'ink', name: 'Ink' }] }
  assert.equal(match(current, candidate).type, 'teach')
  assert.equal(match(owner, candidate).type, 'none')
  assert.equal(match(owner, { teaching, learning }).type, 'learn')
  assert.equal(match(current, { teaching, learning }).type, 'both')
})

test('private proof, portfolios and incomplete projects stay out of public search and filters', () => {
  const skill = offer('Python')
  const proof = skill.evidence[0]
  const privateProof = { ...proof, id: 'private', audience: 'private', title: 'secret' }
  const portfolio = { ...proof, kind: 'portfolio' }
  for (const evidence of [[], [portfolio], [privateProof], [portfolio, privateProof], [{ ...proof, description: '' }], [proof, proof]]) {
    const student = { fullName: 'Lee', teaching: [{ ...skill, evidence }], learning }
    const records = catalogue(current, [student])
    assert.equal(records[0].type, 'teach')
    assert.deepEqual(publicTeaching(student), [])
    assert.deepEqual(discover(records, { query: 'Python' }), [])
    assert.deepEqual(discover(records, { teaching: 'python' }), [])
  }
  assert.ok(meetsRequirements({ ...skill, evidence: [privateProof] }))
  const mixed = { ...skill, evidence: [privateProof, { ...proof, credentialId: 'secret', attachmentKey: 'secret' }] }
  assert.equal(publicTeaching({ teaching: [mixed] })[0].evidence.length, 1)
  assert.doesNotMatch(JSON.stringify(publicTeaching({ teaching: [mixed] })), /secret/)
  assert.deepEqual(publicTeaching({ teaching: [mixed, skill] }), [])
})

test('saved evidence changes recalculate potential recommendations, drafts stay isolated', () => {
  const candidate = { fullName: 'Lee', learning: [...learning, { name: 'Art' }] }
  const recommended = profile => catalogue(profile, [candidate]).filter(row => row.type !== 'none').length
  const saved = globalThis.structuredClone(current)
  const draft = globalThis.structuredClone(saved)
  const skill = draft.teaching[0]
  const proof = skill.evidence.pop()
  assert.equal(recommended(draft), 0)
  assert.equal(recommended(saved), 1)
  skill.evidence.push(proof)
  assert.equal(recommended(draft), 1)
  proof.url = ''
  assert.equal(recommended(draft), 0)
  proof.url = 'https://example.org/'
  skill.name = 'Art'
  assert.equal(recommended(draft), 0)
  skill.evidence = [draftEvidence(proof, skill)]
  assert.equal(recommended(draft), 1)
})

test('production scripts exclude development students and evidence', async () => {
  const result = await build({ mode: 'production', logLevel: 'silent', build: { write: false } })
  const scripts = [result].flat().flatMap(bundle => bundle.output)
    .filter(file => file.type === 'chunk').map(file => file.code).join('\n')
  assert.ok(scripts.length)
  assert.doesNotMatch(scripts, /Avery Reed|Fern Patel|Jules Chen|Sam Bell|Mira Ellis|Rowan Lee|Fictional gallery|Fictional student exercise|learner@example/)
})
