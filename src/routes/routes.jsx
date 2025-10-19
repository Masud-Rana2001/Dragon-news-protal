
import { createBrowserRouter } from 'react-router';
import HomeLayout from '../layouts/HomeLayout';
import CatoragyNews from '../pages/Category/CatoragyNews';
import HomePage from '../pages/HomePage';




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
        loader:()=>fetch('/news.json')
      }
    ]
  }
]);

export default router;