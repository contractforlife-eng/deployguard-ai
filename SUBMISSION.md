# DeployGuard AI — Devpost submission draft (English)

**Category:** Apps for Software Teams (confirm the selection on the live Devpost form).
**Main technology:** Atlassian Forge + Jira.
**Bonus prizes:** None selected.

## Elevator pitch
DeployGuard AI helps software teams explain deployment readiness inside Jira by combining live issue blockers with release evidence and actionable risk findings.

## Inspiration
A release may look ready in a ticket even when review, rollback planning, test evidence or vulnerability remediation is incomplete. Release coordinators need transparent evidence rather than a black-box recommendation.

## What it does
DeployGuard AI presents the current Jira issue and its standard blocking dependencies in a Forge UI Kit issue panel. Teams enter manually confirmed CI, approval, rollback, production, migration and vulnerability evidence. A deterministic engine produces a bounded risk score, ALLOW/REVIEW/BLOCK recommendation and the reasons behind it. Missing Jira context or unknown blocker statuses trigger review, while an open blocker prevents an ALLOW recommendation. The app is advisory and does not control deployment pipelines.

## How we built it
Atlassian Forge, Forge UI Kit (React), Forge Resolver and the Forge bridge's authenticated Jira REST API access. The app reads Jira evidence using the current user's permissions and returns explainable rule-based recommendations. A standalone Node.js dashboard provides a separate manual-input demo. No paid LLM calls or trained model are used.

## Challenges
Separating manually supplied evidence from data available directly in Jira, handling missing blocker statuses without implying safety, and making every decision explainable.

## Accomplishments
The repository implements the Forge issue panel and the Jira evidence parser, with automated tests covering the risk rules, standard blocking links, unresolved and unknown dependencies, malformed responses and invalid input. Forge lint passed, and DeployGuard AI version 2.0.0 was successfully deployed to both development and production. Production installation succeeded on an isolated Jira demo site. A real Jira issue test returned live context and verified ALLOW (0/100), REVIEW (35/100, missing test evidence), and BLOCK (50/100, one critical vulnerability). Independent judges’ installations have not been tested.

## What we learned
A trustworthy deployment recommendation should describe data provenance and uncertainty explicitly instead of treating missing information as safe.

## What's next
After initial production validation, future work could integrate CI test evidence and release approvals with explicit authorization. These are planned, not implemented features.

## Links
- Source: https://github.com/contractforlife-eng/deployguard-ai
- Forge production installation URL: Generated and verified; retrieve from the Atlassian Developer Console distribution page for submission (not published in this repository).
- Final public YouTube demo: https://youtu.be/BIpFrEkbiPY — 1:35 English narrated walkthrough with English captions and actual screenshots from live Jira testing. YouTube Studio confirms public visibility and completed SD/HD processing. The video uses screenshots rather than continuous screen-recorded interaction.

## Submission gates
Before submitting manually: registration, deployment and official lint are complete; installation on a separate Jira demo environment and initial live tests are complete; the shareable installation link is generated and its landing page verified. The final English demonstration video is public and processed. Verify playback and suitability of its demonstration format, paste the actual installation URL into the submission, review all Devpost fields and submit manually. Independent-account installation remains unverified. See [judge instructions](FORGE_DEPLOYMENT.md). Do not claim completion of any unverified gate.
