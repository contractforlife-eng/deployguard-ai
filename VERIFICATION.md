# Verification status — December 20, 2026

| Gate | Status |
|---|---|
| GitHub repository | Existing public source repository verified |
| Rule and Jira dependency unit tests | 12 passing locally and in GitHub Actions |
| Forge dependencies | Installed successfully with npm; upstream peer/deprecation warnings |
| Forge source JSX/JavaScript parsing | Passed using Babel parser |
| Forge risk engine parity with standalone | Files identical |
| Forge CLI | Installed version 16.2.0 |
| Forge official lint | Passed — no issues found |
| Real Forge app registration and app ID | Registered and verified in Atlassian Developer Console — app ID `2f3ed7ef-3a68-4bf5-a9aa-839c75b7a971` |
| Development and production deployment | Both deployed successfully, version 2.0.0 |
| Live Jira installation | Production installation succeeded on an isolated demo Jira site; status Up-to-date |
| Live interactive Jira test | Passed on isolated demo issue PLAT-33510: live issue context returned, zero critical vulnerabilities and three completed checks yielded ALLOW 0/100; one critical vulnerability yielded BLOCK 50/100 with explanation; missing passing-test evidence yielded REVIEW 35/100, and restoring the evidence returned ALLOW 0/100. Independent judges’ installation remains untested. |
| Production installation sharing link | Sharing with anyone enabled with owner approval; Jira link generated and installation landing page verified. Get app opens the administrator site picker; only the existing isolated demo site is available in the owner’s account. Independent-account installation not verified. Link reserved for judges. |
| Demo video | Final 1:35 English narrated walkthrough with English captions, actual live Jira test screenshots and custom thumbnail: https://youtu.be/BIpFrEkbiPY ; YouTube Studio confirms Public and finished SD/HD processing. Continuous screen-recorded interaction is not included. |
| Devpost | Submitted and verified live on December 20, 2026. Submission ID 1321619. Public project: https://devpost.com/software/deployguard-ai-4dpa39 |

Production deployment: https://github.com/contractforlife-eng/deployguard-ai/actions/runs/50654492960

Development deployment: https://github.com/contractforlife-eng/deployguard-ai/actions/runs/50654276225

Demo installation: https://github.com/contractforlife-eng/deployguard-ai/actions/runs/50654797676

No payment method was added and no paid LLM was enabled. The owner explicitly confirmed the Codegeist submission and eligibility statements before submission. Live interactive tests demonstrate these three scenarios, not competition eligibility or every possible Jira workflow.
