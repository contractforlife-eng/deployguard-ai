# DeployGuard AI

An explainable deployment-readiness assistant for Jira and a standalone web demo. It uses deterministic rules, not a paid LLM or a trained AI model. Inputs are manually supplied evidence, not independently verified telemetry.

## Run locally
Node.js 20+: `npm test`, then `node src/server.js` and open http://localhost:8080.
CLI: `npm start -- examples/safe.json`.

## Forge
In forge/, install dependencies, register the app using the Forge CLI, then run forge lint, forge deploy and forge install for a Jira test site. Registration adds the app ID to manifest.yml. Review current Forge pricing before deployment. No external AI calls or storage are used. The Jira integration requires live validation before submission.

## Demo
Assess a safe release with all three readiness checks selected and zero critical vulnerabilities. Then enter one critical vulnerability to see BLOCK and remediation guidance. Decisions are advisory and do not enforce a CI gate.

## Submission status
Standalone demo and Forge source are provided. Forge installation and contest submission require verification; do not claim they are complete until confirmed.
