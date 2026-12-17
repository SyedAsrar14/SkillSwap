# PROPOSED · Core relationships

PENDING APPROVAL under [D02, D11, D13 and D16](../architecture/CORE_INTEGRATION_DECISIONS.md). See the [column dictionary](FRONTEND_DATABASE_HANDOVER.md) for nullability, checks and composite uniqueness. This represents one design option only.

```mermaid
erDiagram
    accounts ||--o| profiles : owns
    profiles ||--o{ student_skills : lists
    student_skills ||--o{ evidence : supports
    profiles |o--o| attachments : photo
    evidence |o--o| attachments : document
    accounts {
        uuid id PK
        text email
        timestamptz created_at
        timestamptz updated_at
    }
    profiles {
        uuid id PK
        uuid account_id FK, UK
        text full_name
        text username
        text bio
        text location
        text time_zone
        text college
        text department
        text degree
        text study_year
        text github_url
        text linkedin_url
        text portfolio_url
        text learning_availability
        text teaching_availability
        text visibility
        bigint revision
        timestamptz created_at
        timestamptz updated_at
    }
    student_skills {
        uuid id PK
        uuid profile_id FK
        text role
        text name
        text name_key
        text proficiency
        text description
        text goal
        timestamptz created_at
        timestamptz updated_at
    }
    evidence {
        uuid id PK
        uuid skill_id FK
        text skill_key
        text kind
        text audience
        text title
        text issuer
        date issue_date
        text credential_id
        text url
        text description
        text technologies
        text contribution
        timestamptz created_at
        timestamptz updated_at
    }
    attachments {
        uuid id PK
        uuid profile_id FK, UK
        uuid evidence_id FK, UK
        text storage_key UK
        text original_name
        text mime_type
        bigint size_bytes
        timestamptz created_at
        timestamptz updated_at
    }
```

Read from left to right. An account can exist before its one profile. The profile contains academic, link, availability and visibility columns. It can list many skills. Each skill has one owner and role. Only teaching entries can have evidence, including zero items while drafting.

Each file has exactly one parent. The two optional lines express alternatives. A profile has at most one photo and an evidence item at most one document. An exclusive parent check prevents either two owners or no owner. A certificate needs a file at commit. For a project a URL can replace the file. A file's owner follows its parent chain to the account. PK identifies a row, FK links a parent and UK prevents duplicate values. Binary storage and authentication provider details remain outside this diagram.
