import { createBrowserRouter } from "react-router-dom";
import LoginPage from '../Page/LoginPage';
import BuscarCita from '../Page/BuscarCita';
import AgendarCita from '../Page/AgendarCita';
import EditCita from '../Page/EditCita';
import App from '../App';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App /> ,
    children: [
      { path: "/", element: <LoginPage /> },
      { path: "/buscarcita", element: <BuscarCita /> },
      { path: "/agendarcita", element: <AgendarCita /> },
      { path: "/editarcita", element: <EditCita /> }
    ]
  }
]);
