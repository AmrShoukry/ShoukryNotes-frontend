import { createBrowserRouter, Navigate } from 'react-router-dom';
import NotFound from '../pages/NotFound';
import ProtectedRoute from './ProtectedRoute';
import AnonymousRoute from './AnonymousRoute';
import Dashboard from '../pages/Dashboard';
import Login from '../pages/Login';
import Register from '../pages/Register';
import AuthLayout from '../pages/layouts/AuthLayout';
import ProtectedLayout from '../pages/layouts/ProtectedLayout';
import Notes from '../pages/Notes';
import Profile from '../pages/Profile';
import NewNote from '../pages/NewNote';
import EditNote from '../pages/EditNote';
import NotePreview from '../pages/Note';

export const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <ProtectedLayout />,
        children: [
          {
            path: '/',
            element: <Navigate to="/dashboard" replace />,
          },
          {
            path: '/dashboard',
            element: <Dashboard />,
          },
          {
            path: '/notes',
            element: <Notes />,
          },
          {
            path: '/notes/new',
            element: <NewNote />,
          },
          {
            path: '/notes/:id/edit',
            element: <EditNote />,
          },
          {
            path: '/notes/:id',
            element: <NotePreview />,
          },
          {
            path: '/profile',
            element: <Profile />,
          },
        ],
      },
    ],
  },
  {
    element: <AnonymousRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: '/login',
            element: <Login />,
          },
          {
            path: '/register',
            element: <Register />,
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);

