# TruthShield variant consolidation — review proposal

Original branches remain untouched.

| Variant | Role | Default branch snapshot |
|---|---|---|
| BeOnTop | Candidate base for this review | ec39583 |
| truthshield_demo | Intermediate version; compare before archive | 48d4948 |
| truthshield | Older variant; preserve family/voice/SOS work for assessment | 6f73abc |

The previous read-only inventory found 35 matching paths between BeOnTop and truthshield_demo, of which 12 had identical blob hashes and 23 differed. BeOnTop has an additional mockData.ts. Truthshield has 27 paths shared with BeOnTop, of which six had identical hashes; four unique components are FamilyScreen, RoleSelectionScreen, SOSReceiveModal and VoiceSetupModal.

## Review matrix

| Capability | Base candidate | Earlier variant | Proposed disposition |
|---|---|---|---|
| Message, chat, call UI | Present | Earlier implementations | Keep base, review behavioral differences |
| Contacts, phone, community, media UI | Present | Intermediate equivalents | Keep base; inspect UI and data changes before consolidation |
| Mock community data | Separate mockData.ts | Earlier data organization | Keep clearly marked sample data |
| Family roles / SOS / voice | Not present as same components | Unique older files | Do not port automatically; verify consent, storage, usability and scope first |
| Voice profile storage | Empty storage stub in candidate | Older IndexedDB functions | Defer until a privacy-oriented design is approved |
| Gemini integration | Local middleware in review branch | Browser API key injection in old branches | Keep local-only configuration; verify full build and provider integration |

This is a feature/path-level review, not exhaustive semantic parity. Before archive or rename: compare the remaining changed files, verify deployments and links, decide whether family/SOS/voice are desired, test selected features, and obtain explicit owner approval. Do not archive, rename, merge, or delete any original repository during the review.
