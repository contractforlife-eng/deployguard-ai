# DeployGuard AI — manual GitHub Actions deployment

The owner has signed in to Atlassian and the existing **DeployGuard Studio** Developer Space was verified to contain no registered apps on December 20, 2026.

## Secure setup (owner only)
1. In [Atlassian API tokens](https://id.atlassian.com/manage-profile/security/api-tokens), create a scoped API token for Forge, with the shortest practical expiry and only the permissions necessary for Forge registration/deployment. Do not share the token in chat or source files.
2. In the repository [Actions secrets settings](https://github.com/contractforlife-eng/deployguard-ai/settings/secrets/actions), create two repository secrets:
   - `FORGE_EMAIL`: email of the Atlassian developer account
   - `FORGE_API_TOKEN`: the scoped Forge token
3. Review [Atlassian developer terms](https://developer.atlassian.com/platform/marketplace/atlassian-developer-terms/) and confirm you accept them before initial registration. Use no payment method or paid LLM.
4. Open [Actions](https://github.com/contractforlife-eng/deployguard-ai/actions), select **Forge deployment (manual only)**, then **Run workflow** on main. Choose `register-development` and explicitly check the terms checkbox. Run once. This registers the app and commits only the non-secret generated app ID before lint and development deployment.
5. If registration succeeds but persistence fails, recover the existing app ID from the Developer Console and save it in `forge/manifest.yml` before running `deploy-development`. Do not register twice.
6. After live Jira installation and verification, manually select `deploy-production`. Generate the public judge installation link through the Atlassian Developer Console distribution controls.
7. Remove the two repository secrets and revoke the scoped token when deployment is finished if it is no longer required.

The workflow never runs on pull requests, pushes, or schedules. It contains no paid API calls. The GitHub runner deployment is not evidence of judge-site functionality; complete the live test plan and video after install. If GitHub Actions write permissions are blocked, the registration ID is available in the run summary and can be committed manually. Never enable billing to resolve an error.
