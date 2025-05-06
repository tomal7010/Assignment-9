import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../pages/Home";
import Bills from "../pages/Bills/Bills";
import BillDetail from "../pages/Bills/BillDetail";
import Profile from "../pages/Profile";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AuthLayout from "../layouts/AuthLayout";
import PrivateRoute from "../provider/PrivateRoute";
import UpdateProfile from "../pages/UpdateProfile";



const router = createBrowserRouter(
[
    {
    path:"/",
    element: <HomeLayout></HomeLayout>,
    
    
    children:[
        {
        path:"",
        element: <Home></Home>
        },
    ]
    },
    {
        path:"/bills",
        element: <PrivateRoute>
            <Bills></Bills>
        </PrivateRoute>,
        
        },

        {
            path:"/billDetail/:id",
            element: <PrivateRoute>
            <BillDetail></BillDetail>
        </PrivateRoute>,
            },

            {
                path:"/profile",
                element: <PrivateRoute>
                <Profile></Profile>
            </PrivateRoute>,
                
                },

                {
                    path:"/auth",
                    element: <AuthLayout></AuthLayout>,
                    children: [
                        {
                            path: "/auth/login",
                            element:<Login></Login>
                        },
                        {
                            path: "/auth/register",
                            element:<Register></Register>
                        }
                    ]
                    },
                    {
                        path:"/update-profile",
                        element: <PrivateRoute>
                        <UpdateProfile></UpdateProfile>
                    </PrivateRoute>,
                        },


        {
            path:"/*",
            element: <h1>Error-404</h1>
            },

]
)
export default router;