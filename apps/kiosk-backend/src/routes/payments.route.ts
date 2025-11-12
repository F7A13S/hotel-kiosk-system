
import { Express } from 'express'
import { PaymentsController } from '../controllers/payments.controller'
export const registerPayments = (app: Express) => {
  const c = new PaymentsController()
  app.post('/api/pay/authorize', c.authorize)
  app.post('/api/pay/capture', c.capture)
}
