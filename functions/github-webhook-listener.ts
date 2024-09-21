import { Handler } from 'aws-lambda'
import { Webhooks } from '@octokit/webhooks'
import { Resource } from 'sst'

type Event = {
  requestContext: {
    http: {
      method: string
    }
  }
  headers: {
    'x-hub-signature-256': string
  }
  body: string
}

const webhooks = new Webhooks({
  secret: Resource.WebhookSecret.value,
})

export const handler: Handler<Event> = async (event) => {
  if (event.requestContext.http.method !== 'POST') {
    return {
      statusCode: 405,
      body: 'Method not allowed',
    }
  }

  const { headers, body } = event
  const signature = headers['x-hub-signature-256']

  if (!(await webhooks.verify(body, signature))) {
    return {
      statusCode: 401,
      body: 'Webhook signature failed verification',
    }
  }

  const parsedBody = JSON.parse(body)
  console.log({ event: parsedBody.action })

  return { statusCode: 200, body: 'Success' }
}
