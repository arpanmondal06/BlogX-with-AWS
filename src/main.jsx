import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Provider } from 'react-redux'
import store from './store/store.js'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import Home from './pages/Home.jsx'
import { AuthLayout, Login } from './components/index.js'
import AddPost from "./pages/AddPost";
import Signup from './pages/Signup'
import EditPost from "./pages/EditPost";
import Post from "./pages/Post";
import AllPosts from "./pages/AllPosts";

(function () {
  const RUNTIME = (typeof window !== 'undefined' && window.__ENV__) ? window.__ENV__ : {};

  const APP_CONFIG = {
    VITE_APPWRITE_URL: RUNTIME.VITE_APPWRITE_URL || import.meta.env.VITE_APPWRITE_URL || '',
    VITE_APPWRITE_PROJECT_ID: RUNTIME.VITE_APPWRITE_PROJECT_ID || import.meta.env.VITE_APPWRITE_PROJECT_ID || '',
    VITE_APPWRITE_DATABASE_ID: RUNTIME.VITE_APPWRITE_DATABASE_ID || import.meta.env.VITE_APPWRITE_DATABASE_ID || '',
    VITE_APPWRITE_COLLECTION_ID: RUNTIME.VITE_APPWRITE_COLLECTION_ID || import.meta.env.VITE_APPWRITE_COLLECTION_ID || '',
    VITE_APPWRITE_BUCKET_ID: RUNTIME.VITE_APPWRITE_BUCKET_ID || import.meta.env.VITE_APPWRITE_BUCKET_ID || '',
    VITE_TINYMCE_API_KEY: RUNTIME.VITE_TINYMCE_API_KEY || import.meta.env.VITE_TINYMCE_API_KEY || ''
  };

  // Expose globally for easy access anywhere in the app
  window.__APP_CONFIG__ = APP_CONFIG;
})();

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
        {
            path: "/",
            element: <Home />,
        },
        {
            path: "/login",
            element: (
                <AuthLayout authentication={false}>
                    <Login />
                </AuthLayout>
            ),
        },
        {
            path: "/signup",
            element: (
                <AuthLayout authentication={false}>
                    <Signup />
                </AuthLayout>
            ),
        },
        {
            path: "/all-posts",
            element: (
                <AuthLayout authentication>
                    {" "}
                    <AllPosts />
                </AuthLayout>
            ),
        },
        {
            path: "/add-post",
            element: (
                <AuthLayout authentication>
                    {" "}
                    <AddPost />
                </AuthLayout>
            ),
        },
        {
            path: "/edit-post/:slug",
            element: (
                <AuthLayout authentication>
                    {" "}
                    <EditPost />
                </AuthLayout>
            ),
        },
        {
            path: "/post/:slug",
            element: <Post />,
        },
    ],
},
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
    <RouterProvider router={router}/>
    </Provider>
  </React.StrictMode>,
)