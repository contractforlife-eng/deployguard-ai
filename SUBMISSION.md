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
The repository implements the Forge issue panel and the Jira evidence parser, with automated tests covering the risk rules, standard blocking links, unresolved and unknown dependencies, malformed responses and invalid input. Forge lint passed, and DeployGuard AI version 2.0.0 was successfully deployed to both development and production. Production installation and live verification remain to be completed.

## What we learned
A trustworthy deployment recommendation should describe data provenance and uncertainty explicitly instead of treating missing information as safe.

## What's next
After validating the Jira app in production, future work could integrate CI test evidence and release approvals with explicit authorization. These are planned, not implemented features.

## Links
- Source: https://github.com/contractforlife-eng/deployguard-ai
- Forge production installation URL: [PENDING — enable external sharing and verify the real installation link]
- Public YouTube video (under five minutes): [PENDING — record the verified Jira workflow and upload]

## Submission gates
Before submitting manually: registration, deployment and official lint are complete; install on a separate Jira test environment, capture actual judge-test outcomes, generate and verify the shareable production installation link, record the actual Jira demonstration, upload a public English video, review and complete Devpost. See [judge instructions](FORGE_DEPLOYMENT.md). Do not claim completion of any unverified gate.
