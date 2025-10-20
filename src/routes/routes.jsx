
import { createBrowserRouter } from 'react-router';
import HomeLayout from '../layouts/HomeLayout';
import CatoragyNews from '../pages/Category/CatoragyNews';
import HomePage from '../pages/HomePage';
import Authlayout from '../layouts/Authlayout';
import Login from '../pages/Login';
import Registration from '../pages/Registration';
import NewsDetails from '../layouts/NewsDetails';
import PrivateRoutes from './PrivateRoutes';
import Loading from './../pages/Loading';





const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    children: [
      {
        path: "",
        Component: HomePage,
      },
      {
        path: "/category/:id",
        Component: CatoragyNews,
        loader: () => fetch('/news.json'),
        hydrateFallbackElement:<Loading/>
      }
    ]
  },
  {
    path: "/auth",
    element: <Authlayout />,
    children: [
      {
        path: '/auth/login',
        element: <Login />
      },
      {
        path: '/auth/register',
        element: <Registration />
      },
    ]
  }, {
    path: "news-details/:id",
    element: <PrivateRoutes>
               <NewsDetails />
             </PrivateRoutes>,
    loader: () => fetch("/news.json"),
     hydrateFallbackElement:<Loading/>
  }
]);

export default router;