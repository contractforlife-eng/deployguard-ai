# DeployGuard AI — Forge deployment and judge instructions

## Owner setup (one time)

Use Node.js 22 and the Atlassian Forge CLI. Confirm current Forge usage allowances and do not enable paid LLM features or add billing details for this project. This app has no LLM API calls, external network access or persistent hosted storage.

1. From the actual repository root, run:
   ```sh
   npm test
   cd forge
   npm ci --no-audit --no-fund
   npm install -g @forge/cli@16.2.0
   forge settings set usage-analytics false
   forge login
   forge whoami
   ```
2. Log in with the account owning the app, using a **scoped Forge API token** created at https://id.atlassian.com/manage-profile/security/api-tokens. Enter the token only in the secure CLI prompt. Never commit or share it.
3. If no app has been registered yet, run `forge register` and name it **DeployGuard AI**. This writes the real app ID into `manifest.yml`. If already registered, use the actual registered app ID rather than creating a duplicate. Never invent an ID.
4. Run `forge lint` and fix any errors. Run `forge deploy -e development`, then `forge install --demo-site` or `forge install` (select Jira and a test site).
5. Run the judge test plan below in a Jira issue. Verify that the live context and both manual and Jira-blocker results match expectations. If already installed and scopes changed, use the appropriate Forge install upgrade command.
6. Run `forge deploy -e production` only after successful tests. In [Atlassian developer console](https://developer.atlassian.com/console/myapps/), open DeployGuard AI > Distribution, choose sharing outside the owner's organization, select Jira, complete details and copy the installation URL. Confirm on a separate test site/account that the production link is installable by an administrator.
7. Add the actual production install link to the Devpost submission (and preparation dashboard). Never submit a guessed link.

Official docs: [Forge setup](https://developer.atlassian.com/platform/forge/getting-started/), [production deployment](https://developer.atlassian.com/platform/forge/staging-and-production-apps/), [sharing](https://developer.atlassian.com/platform/forge/distribute-your-apps/), [Codegeist rules](https://codegeist2026.devpost.com/rules).

## Judge instructions (English draft; use after verification)

**Installation link:** Use the production Forge installation URL supplied in the Devpost submission (generated from the distribution page; not included in this public repository).

**Requirements:** An Atlassian Cloud site with Jira, a user authorized to install apps, and a Jira project where the judge can create and browse issues and issue links. No additional account, external API key, storage configuration or paid LLM is needed for the app's functionality.

1. Follow the above installation link, choose the Jira site and consent to the app's read-only Jira scope.
2. Open or create a Jira issue (for example, a release task). In the issue view, select the DeployGuard AI panel from the app/issue actions.
3. Confirm the panel displays the real issue key, summary, status and priority. Click Refresh Jira evidence if necessary.
4. Confirm passing tests, independent approval and rollback readiness, leave production and database migration unchecked, and enter 0 critical vulnerabilities. Click Assess deployment. With no blocking links, the expected result is ALLOW and a risk score of 0.
5. Uncheck Required tests passed, leaving the other evidence unchanged and vulnerability count at 0. Assess again: expected REVIEW, 35/100, with a passing-test finding. Re-check Required tests passed and verify ALLOW 0/100. Enter 1 critical vulnerability, click Assess deployment again, and expect BLOCK with the security finding. Reset the count to 0.
6. Create a separate open issue and link it to the release issue with the standard **is blocked by** relationship. Refresh Jira evidence, then assess again: expected BLOCK, showing the open dependency.
7. Move the blocking issue to a Done status and refresh again. With the other evidence unchanged, expect ALLOW.
8. If a Jira blocking link exists but its status is unavailable, expect REVIEW at minimum. If Jira access fails, the app explicitly displays the unavailable-context message and cannot return ALLOW based solely on otherwise safe manual inputs.

All recommendations are advisory. The app does not write issues, alter workflows or trigger deployments.
