import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import CourseList from '../pages/CourseList';
import CourseDetail from '../pages/CourseDetail';
import DashboardAdmin from '../pages/DashboardAdmin';
import DashboardStudent from '../pages/DashboardStudent';
import DashboardInstructor from '../pages/DashboardInstructor';
import NotFound from '../pages/NotFound';
import PrivateRoute from './PrivateRoute';

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            { path: '/', element: <Home /> },
            { path: '/login', element: <Login /> },
            { path: '/register', element: <Register /> },
            { path: '/courses', element: <CourseList /> },
            { path: '/courses/:id', element: <CourseDetail /> },
            { path: '/dashboard/admin', element: <PrivateRoute><DashboardAdmin /></PrivateRoute> },
            { path: '/dashboard/student', element: <PrivateRoute><DashboardStudent /></PrivateRoute> },
            { path: '/dashboard/instructor', element: <PrivateRoute><DashboardInstructor /></PrivateRoute> },
            { path: '*', element: <NotFound /> },
        ],
    },
]);

export default router;