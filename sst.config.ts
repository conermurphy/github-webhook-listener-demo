/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: 'github-webhook-listener-demo',
      removal: input?.stage === 'production' ? 'retain' : 'remove',
      home: 'aws',
      providers: {
        aws: {
          profile: process.env.PROFILE,
        },
      },
    }
  },
  async run() {
    await import('./infra/functions')
  },
})
