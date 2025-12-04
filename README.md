# GitHub Webhook Listener Demo

Listen to GitHub webhooks locally via SST.

## Getting started

1. Clone this repo
2. Install dependencies (`npm i`)
3. Install SST (`npx sst install`)
4. Configure AWS SSO if not already configured. [See this guide](https://sst.dev/docs/aws-accounts/)
5. Set your SSO profile name in the `.env` file using `.env.example` as the base
6. Generate a new webhook secret (`openssl rand -hex 32`)
7. Set your webhook secret as an SST secret (`npx sst secret set WebhookSecret <WEBHOOK_SECRET_VALUE> --stage development`)
8. Start your SST development server (`npx sst dev --stage development`)
9. Create your new webhook on GitHub, providing your new Lambda URL and webhook secret
10. Start listening to events locally!

