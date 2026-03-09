import {Layout} from "@/components/Layout";
import {ErrorElement} from "@/pages/ErrorPage.tsx";
import {HomePage} from "@/pages/HomePage";
import {CreateLRequestPage} from "@/pages/LRequest/CreateLRequestPage.tsx";
import {NotFoundPage} from "@/pages/NotFoundPage";
import {WelcomePage} from "@/pages/WelcomePage";
import {PrivateRoute} from "@/routes/components/PrivateRoute";
import {PublicRoute} from "@/routes/components/PublicRoute";
import {Routes} from "@/types/routes.ts";
import {createBrowserRouter} from 'react-router-dom';
import {LRequestPage} from "src/pages/LRequest/LRequestPage";
import {LoginPage} from "src/pages/User/LoginPage";
import {ProfilePage} from "src/pages/User/ProfilePage";
import {RegisterPage} from "src/pages/User/RegisterPage";
import {EditLRequestPage} from "@/pages/LRequest/EditLRequestPage.tsx";
import {MyRequestsPage} from "@/pages/LRequest/MyRequestsPage.tsx";
import {MyResponsesPage} from "@/pages/LRequest/MyResponsesPage.tsx";
import {UpdateSelfUserPage} from "@/pages/User/UpdateSelfUserPage";

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout/>,
        errorElement: <ErrorElement/>,
        children: [
            {
                path: Routes.HomePage,
                element: <HomePage/>,
            },
            {
                path: Routes.WelcomePage,
                element: <WelcomePage/>,
            },
            {
                path: Routes.LoginPage,
                element: <PublicRoute><LoginPage/></PublicRoute>,
            },
            {
                path: Routes.RegisterPage,
                element: <PublicRoute><RegisterPage/></PublicRoute>,
            },
            {
                path: Routes.UpdateSelfUserPage,
                element: <PrivateRoute><UpdateSelfUserPage/></PrivateRoute>,
            },
            {
                path: Routes.ProfilePage,
                element: <PrivateRoute><ProfilePage/></PrivateRoute>,
            },
            {
                path: Routes.OtherProfilePage,
                element: <ProfilePage/>,
            },
            {
                path: Routes.CreateLRequestPage,
                element: <PrivateRoute><CreateLRequestPage/></PrivateRoute>,
            },
            {
                path: Routes.EditLRequestPage,
                element: <PrivateRoute><EditLRequestPage/></PrivateRoute>,
            },
            {
                path: Routes.LRequestPage,
                element: <PrivateRoute><LRequestPage/></PrivateRoute>,
            },
            {
                path: Routes.RequestsPage,
                element: <PrivateRoute><MyRequestsPage/></PrivateRoute>,
            },
            {
                path: Routes.ResponsesPage,
                element: <PrivateRoute><MyResponsesPage/></PrivateRoute>,
            },
            {
                path: '*',
                element: <NotFoundPage/>,
            },
        ],
    },
]);

export default router;
