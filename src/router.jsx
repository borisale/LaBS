import { createBrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import Inicio from "./pages/Inicio.jsx";
import Explorar from "./pages/Explorar.jsx";
import Rutinas from "./pages/Rutinas.jsx";
import RutinaDetailPage from "./pages/RutinaDetailPage.jsx";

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
                element: <RutinaDetailPage />
            },
            {
                path: "/rutinas",
                element: <Rutinas />
            }
        ]
    }
]);

export default router;