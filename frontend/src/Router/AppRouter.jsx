import { createBrowserRouter, RouterProvider } from "react-router-dom"
import HomePage from "../pages/HomePage"
import AuthPage from "../pages/AuthPage"
import ProtectedRoute from "../components/ProtectedRoute"

// ✅ Define router OUTSIDE the component
const router = createBrowserRouter([
    {
        path: "/",
        element: <AuthPage />
    },
    {
        path: "/profile",
        element: <ProtectedRoute />,
        children: [
            {
                index: true,
                element: <HomePage />
            }
        ]
    }
])

const AppRouter = () => {
    return <RouterProvider router={router} />
}

export default AppRouter