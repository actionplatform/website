export const PRIVACY = `# Privacy Policy

**Last updated: 2026-12-08**

Action Platform is open source software. This page says what the software and this website do with data. Questions go to [GitHub issues](https://github.com/actionplatform/action-platform/issues).

## This website

actionplatform.io is a static site served from GitHub Pages. It sets no cookies and runs no analytics. The docs pages are fetched in your browser from raw.githubusercontent.com, so GitHub sees those requests.

## The CLI and the MCP server on your machine

The CLI and the MCP server run on your machine. They send nothing to Action Platform unless you log in to a platform with \`action-platform login\`.

- Git and code host calls use your own credentials, such as \`GH_TOKEN\` or the \`gh\` login.
- Templates are read from a GitHub repository, \`actionplatform/templates\` by default.
- After login, the token is kept in your operating system keyring. The server address and scope are kept in \`~/.action-platform/credentials.json\`. Without a keyring, the token is kept in that file.
- Error reporting to Sentry is off. It is on only if you install the \`sentry\` extra and set \`AP_SENTRY_DSN\`.

## A platform you log in to

A platform is a server that stores your organization's data in its own database. Whoever runs that server decides where the data lives. Action Platform runs one at cloud.actionplatform.io; any platform you or someone else hosts is run by its operator. A platform stores:

- **Accounts.** Name, email, a password hash (scrypt), the avatar image if any, and sessions with IP address and user agent. With Google sign-in on, the linked Google account.
- **Organizations.** Name, slug, logo, members and their roles, teams, invitations (email or code host login) and settings such as the Git author name and email.
- **Tokens.** Name, scope, reach, expiry and last use of each API token, and the names of the programs seen using it. The token itself is not stored.
- **Connections.** Tokens for code hosts and CI servers, OAuth app secrets, webhook secrets and the organization's AI key. They are sealed with AES-256-GCM before they reach the database.
- **App and repository metadata.** Projects, apps, repository names and branches, releases, pull requests, CI runs, configuration, and pending file edits not yet committed.
- **Security scans.** Dependency names and versions read from lockfiles, and the findings. Names and versions are sent to OSV.dev to look up known vulnerabilities.
- **Job logs.** Every line written by each sync, release, readiness check and deploy. CI logs are masked for known secret shapes.
- **Deployments.** Each deployment, its steps and events, and who did it.
- **Organization events.** Who invited, added, removed or changed a member or team, and when.
- **AI.** If an organization turns AI on, its provider and model, monthly token counts and the results kept for reuse. AI calls go to the provider the organization chose, with its own key.

Sessions last 7 days. Password reset links last 30 minutes. API tokens last 90 days, or 30 days with the admin scope. You can revoke tokens and sessions yourself under Team, Sessions.

## Code hosts and clouds

The platform acts on your code host and your clouds with the credentials you connect, and with the role of the person who asks. It stores no cloud access key. For a deploy, it signs a token about one app that is valid for five minutes. On AWS that token is exchanged for credentials that last one hour.

## Error reporting

If the operator sets a Sentry DSN, the API and web app report unhandled errors, the request route (never the body) and sampled traces. IP addresses, cookies, headers and user identifiers are not sent.

## Contact

Open an issue at [github.com/actionplatform/action-platform/issues](https://github.com/actionplatform/action-platform/issues).
`;
