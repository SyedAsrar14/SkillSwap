import { Badge } from '../../components/Foundation.jsx'
import { usePhotoUrl } from '../../context/ProfileContext.jsx'
import { evidenceTypes } from './profileModel.js'
import { complete, evidenceStatus, needsReview, resourceLink, validAttachment } from './evidenceModel.js'

export function SkillStatus({ skill }) {
  const status = evidenceStatus(skill)
  const review = skill.evidence.some(item => needsReview(item, skill))
  return <>
    <div className="actions">
      <Badge>{skill.evidence.length} evidence {skill.evidence.length === 1 ? 'item' : 'items'}</Badge>
      <Badge tone={status === 'Frontend evidence requirements met' ? 'info' : 'warning'}>{status}</Badge>
    </div>
    {review && <p className="evidence-warning" role="status">The skill name changed. Earlier evidence may no longer apply. Edit each affected item to reassess its relevance or replace it.</p>}
    <small>Teaching unavailable. Profile requirements and backend authorization are still pending. Local checks do not verify evidence.</small>
  </>
}

export function AttachmentPreview({ file }) {
  const url = usePhotoUrl(file)
  if (!url) return null
  return <div className="attachment-preview">
    <strong>{file.name}</strong>
    <small>{file.type} · {file.size.toLocaleString()} bytes</small>
    {file.type === 'application/pdf'
      ? <a href={url} target="_blank" rel="noopener noreferrer">Open PDF in a new tab</a>
      : <img src={url} alt={'Local preview of ' + file.name} />}
  </div>
}

const linkLabels = {
  project: 'Project', repository: 'GitHub repository', certificate: 'Credential link', portfolio: 'Portfolio',
}

export function EvidenceDetails({ item, skill, own, children }) {
  const link = resourceLink(item.url, item.kind)
  return <article className="profile-entry evidence-item">
    <small>{evidenceTypes[item.kind]} · {skill.name}</small>
    <h3>{item.title}</h3>
    {own && <div className="actions">
      <Badge>{needsReview(item, skill) ? 'Reassessment needed' : complete(item, skill) ? 'Complete locally' : 'Incomplete'}</Badge>
      <small>{item.audience === 'public' ? 'Public preference' : 'Private preference'}</small>
    </div>}
    {item.issuer && <p>Issued by {item.issuer}</p>}
    {item.issueDate && <p>Issue date · {item.issueDate}</p>}
    {own && item.credentialId && <p>Credential ID · {item.credentialId}</p>}
    {item.description && <p className="profile-bio">{item.description}</p>}
    {item.technologies && <p>Technologies · {item.technologies}</p>}
    {item.contribution && <p>Contribution · {item.contribution}</p>}
    {link && <a href={link} target="_blank" rel="noopener noreferrer nofollow">
      {linkLabels[item.kind]} · {new URL(link).hostname} (new tab)
    </a>}
    {own && validAttachment(item.localFile) && <AttachmentPreview key={item.attachmentKey} file={item.localFile} />}
    {!own && item.kind === 'certificate' && <small>Sample metadata only. No certificate file is shared.</small>}
    {item.kind === 'portfolio' && <small>Supplementary only. A portfolio alone cannot satisfy the requirement.</small>}
    {item.kind === 'repository' && <small>Repository access, ownership, authorship and contribution have not been independently checked.</small>}
    {children}
  </article>
}
