import { createBrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import Inicio from "./pages/inicio.jsx";
import Explorar from "./pages/explorar.jsx";
import Rutinas from "./pages/Rutinas.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "/",
                element: <Inicio />
            },
            {
                path: "/explorar",
                element: <Explorar />
            },
            {
                path: "/rutinas/:id",
                element: <Rutinas />
            },
            {
                path: "/rutinas",
                element: <Rutinas />
            }
        ]
    }
]);

export default router;