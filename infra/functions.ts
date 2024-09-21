const webhookSecret = new sst.Secret('WebhookSecret')

export const githubWebhookListener = new sst.aws.Function(
  'GitHubWebhookListener',
  {
    url: true,
    handler: './functions/github-webhook-listener.handler',
    link: [webhookSecret],
    runtime: 'nodejs22.x',
  }
)
