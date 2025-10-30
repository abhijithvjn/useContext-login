import Layout from "./components/Layout/layout";
import PrivateRoute from "./components/PrivateRoute";
import { pageRoutes } from "./constants/pageRoutes";
import About from "./pageRoutes/About";
import Homepage from "./pageRoutes/Homepage";
import Login from "./pageRoutes/Login";

export const routes = [
  {
    path: pageRoutes.HOME,
    element: <Layout />,
    children: [
      {
        path: pageRoutes.HOME,
        element: <Homepage />,
      },
      {
        path: pageRoutes.LOGIN,
        element: <Login />,
      },
      {
        path: pageRoutes.ABOUT,
        element: (
          <PrivateRoute>
            <About />
          </PrivateRoute>
        ),
      },
    ],
  },
];
