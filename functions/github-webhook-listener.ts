import { Handler } from 'aws-lambda'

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

export const handler: Handler<Event> = async (event) => {}
