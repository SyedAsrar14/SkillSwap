import test from 'node:test'
import assert from 'node:assert/strict'
import { File } from 'node:buffer'
import { checkProfile, evidenceFor, safeLink } from '../src/features/profile/profileModel.js'
import {
  checkAttachment, checkImage, complete, draftEvidence, evidenceStatus, resourceLink,
} from '../src/features/profile/evidenceModel.js'

const skill = { id: 'a', name: 'Web Design', evidence: [] }
const project = draftEvidence({
  id: 'work', title: 'Example', kind: 'project', description: 'Example',
  url: 'https://example.org/', audience: 'public',
}, skill)

test('public evidence follows visibility, identity and reassessment', () => {
  const profileSkill = { ...skill, evidence: [project, { ...project, id: 'other', audience: 'private' }] }
  assert.deepEqual(evidenceFor(profileSkill, true), [project])
  assert.equal(evidenceFor(profileSkill, false).length, 2)
  assert.deepEqual(evidenceFor({ ...profileSkill, name: 'Drawing' }, true), [])
  assert.deepEqual(evidenceFor({ ...profileSkill, id: 'b' }, true), [])
  assert.equal(complete(project, { ...skill, name: ' WEB  design ' }), true)
  assert.equal(complete(project, { ...skill, name: 'Drawing' }), false)
})

test('duplicates share normalization with reassessment and IDs must be unique', () => {
  const profile = { fullName: 'Test', github: '', linkedin: '', portfolio: '', learning: [] }
  assert.ok(checkProfile({ ...profile, teaching: [skill, { id: 'b', name: 'Ｗeb   DESIGN' }] }).b)
  assert.ok(checkProfile({ ...profile, teaching: [skill], learning: [skill] }).a)
  assert.deepEqual(checkProfile({ ...profile, teaching: [skill] }), {})
})

test('only an unambiguous qualifying record counts', () => {
  const status = (...evidence) => evidenceStatus({ ...skill, evidence })
  assert.equal(status(), 'Evidence required')
  assert.equal(status(project), 'Frontend evidence requirements met')
  assert.equal(status(project, project), 'Evidence incomplete')
  for (const patch of [{ kind: 'portfolio' }, { kind: 'unknown' }, { kind: 'certificate', issuer: 'Test' },
    { skillId: 'b' }, { localFile: {} }, { url: 'javascript:void(0)' }, { id: '' }]) {
    assert.equal(status({ ...project, ...patch }), 'Evidence incomplete')
  }
})

test('malformed links and deceptive repository paths fail validation', () => {
  for (const url of ['https://@github.com/a', 'https://bad..example.org', 'data:,test']) {
    assert.equal(safeLink(url, 'portfolio'), null)
    assert.equal(resourceLink(url, 'portfolio'), null)
  }
  for (const url of ['https://github.com.example.org/a/b', 'https://github.com/a/b/tree/main']) {
    assert.equal(resourceLink(url, 'repository'), null)
  }
})

test('reject mismatched photos and missing file extensions before decoding', async () => {
  const fake = new File(['RIFF1234WEBP'], 'sample.png', { type: 'image/png' })
  assert.match(await checkImage(fake), /format/)
  assert.match(await checkAttachment(new File(['x'], 'pdf', { type: 'application/pdf' })), /extension/)
})
