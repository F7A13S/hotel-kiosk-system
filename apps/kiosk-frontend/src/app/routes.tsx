import { createBrowserRouter } from 'react-router-dom';

// PAGES
import WelcomePage from '../pages/WelcomePage';
import LookupPage from '../pages/LookupPage';
import IDVerifyPage from '../pages/IDVerifyPage';
import PaymentPage from '../pages/PaymentPage';
import RoomTypePage from '../pages/RoomTypePage';
import AssigningPage from '../pages/AssigningPage';
import SuccessPage from '../pages/SuccessPage';
import ErrorPage from '../pages/ErrorPage';
import CheckoutQRPage from '../pages/CheckoutQRPage';

export const routes = createBrowserRouter([
  { path: '/', element: <WelcomePage /> },
  { path: '/lookup', element: <LookupPage /> },
  { path: '/id', element: <IDVerifyPage /> },
  { path: '/pay', element: <PaymentPage /> },
  { path: '/room-type', element: <RoomTypePage /> },
  { path: '/assign', element: <AssigningPage /> },
  { path: '/success', element: <SuccessPage /> },
  { path: '/error', element: <ErrorPage /> },
  { path: '/checkout-link', element: <CheckoutQRPage /> }
]);
