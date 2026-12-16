
import { createBrowserRouter } from 'react-router-dom';
import { lazy } from 'react';

// --- Pages ---
const Home = lazy(() => import('@pages/Home'));

const router = createBrowserRouter([
    {
        path: '/',
        element: <Home />,
    },
    {
        path: '*',
        element: <div>404 - Page Not Found</div>,
    },
]);

export default router;
