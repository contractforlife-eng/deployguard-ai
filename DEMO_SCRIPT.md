# DeployGuard AI — English video plan (target: 2:30–3:00)

Record this only after the production Forge app is successfully installed and tested. Use demo Jira issues and no confidential information. Upload publicly to YouTube; keep the entire video under five minutes.

| Time | Screen to record | English narration |
|---|---|---|
| 0:00–0:20 | Open the Jira release issue and DeployGuard AI panel | "Release decisions often depend on scattered evidence. DeployGuard AI brings an explainable readiness check into the Jira issue where teams coordinate their release." |
| 0:20–0:45 | Show the live issue key, status, priority and blocking links | "The app reads the current Jira issue using the signed-in user's permissions. This is live issue context, not a mocked dashboard." |
| 0:45–1:15 | Verify the manual evidence, enter zero critical vulnerabilities and assess | "The release coordinator confirms passing tests, independent review and a rollback plan. With no open blockers and no critical vulnerabilities, the recommendation is allow." |
| 1:15–1:40 | Change vulnerability count to one and assess | "Now there is a critical vulnerability. The risk score increases and the app recommends block, with a specific security finding." |
| 1:40–2:25 | Reset vulnerability count; add a real open Jira blocker, refresh and reassess | "A linked open blocker is another reason to stop and review the release. The live Jira evidence changes the recommendation. Once it is resolved, refreshing the evidence allows reassessment." |
| 2:25–2:45 | Show findings, Forge source, and closing summary | "DeployGuard AI runs on Atlassian Forge, uses read-only Jira data and deterministic rules. It requires no paid LLM and is an advisory tool, not an automated deployment gate." |

## Recording checklist
- Verify the installation link and use a real Forge panel in the recording.
- Use English narration or accurate English subtitles.
- Keep personal information, account secrets and unrelated browser tabs out of the recording.
- Confirm the actual duration and public YouTube visibility after uploading.
- Copy the real video URL into the submission. Do not simulate a Forge installation or publish an unverified feature as working.
