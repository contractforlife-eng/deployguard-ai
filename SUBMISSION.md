# DeployGuard AI — submission draft

## Elevator pitch
Explainable release readiness for engineering teams: assess deployment evidence, expose risks, and produce actionable release recommendations in Jira and a standalone dashboard.

## What it does
Scores tests, approval, rollback, production exposure, database migration and critical vulnerabilities. Returns ALLOW, REVIEW or BLOCK with reasons. Exports a JSON report from the web dashboard.

## How it was built
Node.js, native web UI, Atlassian Forge UI Kit and resolver source. Deterministic rules; no generative AI or external paid API. Railway hosts the standalone demo.

## Demo script (90 seconds)
1. Open the dashboard and explain the release evidence inputs.
2. Click Safe demo; show ALLOW and score.
3. Click Risky demo; show BLOCK, score and remediation findings.
4. Export the JSON report.
5. Show the Jira panel only after installing and verifying the Forge app.

## Links
- Source: https://github.com/contractforlife-eng/deployguard-ai
- Demo: https://deployguard-ai-production-6c904feb.up.railway.app/

## Outstanding submission gates
Register Forge app, install on Jira, run Forge lint and live integration test, verify contest eligibility and record actual demo video. No claim of generative AI or automatic enforcement. Submit on Devpost only after these gates.
