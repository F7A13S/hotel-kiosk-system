import type { Express } from 'express';
import { CheckoutController } from '../controllers/checkout.controller';

export const registerCheckout = (app: Express) => {
  const c = new CheckoutController();
  app.post('/api/checkout', c.checkout);
};
