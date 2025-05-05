import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../pages/Home";
import Bills from "../pages/Bills/Bills";
import BillDetail from "../pages/Bills/BillDetail";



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
        element: <Bills></Bills>
        },
        
        {
            path:"/billDetail/:id",
            element: <BillDetail></BillDetail>
            },


        {
            path:"/*",
            element: <h1>Error-404</h1>
            },

]
)
export default router;