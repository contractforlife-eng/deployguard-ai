# DeployGuard AI

**Explainable release-readiness assistant for software teams in Jira.** The Forge issue panel lets a release coordinator combine live Jira issue evidence with manually confirmed tests, approvals, rollback plans, deployment targets, migration exposure and vulnerability counts. An explainable, deterministic rule engine returns **ALLOW**, **REVIEW** or **BLOCK**, a 0–100 risk score and actionable findings. This is an advisory assistant, not a trained AI model, a generative AI integration or an enforced deployment gate.

## Jira integration

The Forge UI Kit panel reads the current Jira issue using the authenticated user's permissions and displays its issue key, summary, status, priority and standard blocking links. Open blockers increase the risk score; unavailable context or unknown blocker status requires review. The app uses the minimum classic Jira read scope, never writes to issues and makes no paid LLM calls. Custom link types are not interpreted; manually confirm other evidence.

## Test locally

Node.js 22 recommended:

```sh
npm test
node src/server.js
```

The standalone demonstration runs at http://localhost:8080. Its inputs are manual, unlike the Forge panel's Jira context. CLI: `npm start -- examples/safe.json`.

## Forge installation

See [Forge deployment and judge instructions](FORGE_DEPLOYMENT.md). Only install using a real shareable production installation link generated from the Atlassian developer console. Do not use the standalone dashboard as evidence of a deployed Forge app.

## Submission materials

- [Devpost draft](SUBMISSION.md)
- [Demo video plan and narration](DEMO_SCRIPT.md)
- [Judge installation and testing instructions](FORGE_DEPLOYMENT.md)
- [Verification status](VERIFICATION.md)

## Limitations

The app does not independently verify CI results, approvals, vulnerability scans or rollback execution. It does not deploy, block or approve releases. No persistent user data is intentionally stored by the app; Jira issue evidence is read transiently with user permissions for the current session. Verify the Forge deployment and judge-site installation before submitting. Do not assert live verification until performed.
