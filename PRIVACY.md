# DeployGuard AI — Privacy Notice

Last updated: December 20, 2026

DeployGuard AI is a Codegeist 2026 demonstration app built on Atlassian Forge for Jira. It provides advisory deployment-risk assessments; it does not execute deployments or change Jira issues.

## Data processed

The Forge issue panel reads the current Jira issue's key, summary, status, priority and standard blocking dependencies through Jira REST API calls under the current user's permissions, and displays them in the Jira session. The assessment resolver receives the manually entered release evidence and derived blocker counts/status-availability flags to calculate an advisory risk result. Users should avoid entering confidential or personal information beyond what is necessary to assess release readiness.

## Storage and sharing

The Forge app does not implement persistent app storage, external network egress, third-party analytics or external LLM calls. The issue context and assessment are held in the current UI session and processed on Atlassian Forge; the app does not independently retain copies of Jira content or transmit them to an external service. Atlassian platform operations and logging are governed by Atlassian's own privacy and service policies. This notice describes the Forge app, not unrelated sites or services.

## Access and deletion

Jira access follows the user's existing Jira permissions. Close the issue panel or refresh the session to clear the local assessment state. A site administrator can remove the app using Atlassian's app-management controls.

## Contact

For questions or privacy concerns, contact DeployGuard Studio through the [project's GitHub issues](https://github.com/contractforlife-eng/deployguard-ai/issues). Do not post secrets, personal data or confidential Jira content in a public issue.

Atlassian privacy information: https://www.atlassian.com/legal/privacy-policy
