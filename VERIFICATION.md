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
| Live interactive Jira test | Passed on isolated demo issue PLAT-33510: live issue context returned, zero critical vulnerabilities and three completed checks yielded ALLOW 0/100; one critical vulnerability yielded BLOCK 50/100 with explanation. Independent judges’ installation remains untested. |
| Production installation sharing link | Sharing with anyone enabled with owner approval; Jira link generated and installation landing page verified. Link reserved for judges. |
| Demo video | English recording plan prepared; 98-second English narrated walkthrough assembled from actual live Jira test screenshots; uploaded and Public selected on YouTube, https://youtu.be/kr6IJ2Iqdn4 ; processing delayed and public playback not yet verified |
| Devpost | English draft prepared; not submitted |

Production deployment: https://github.com/contractforlife-eng/deployguard-ai/actions/runs/50654492960

Development deployment: https://github.com/contractforlife-eng/deployguard-ai/actions/runs/50654276225

Demo installation: https://github.com/contractforlife-eng/deployguard-ai/actions/runs/50654797676

No payment method was added, no paid LLM was enabled and no competition submission was sent. Live interactive tests demonstrate these two scenarios, not competition eligibility or every possible Jira workflow.
