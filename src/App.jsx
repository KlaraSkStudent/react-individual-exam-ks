import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./pages/home-page/HomePage";
import ErrorPage from "./pages/error-page/ErrorPage";
import EventsPage from "./pages/events-page/EventsPage";
import OrderPage from "./pages/order-page/OrderPage";
import SingleEventsPage from "./pages/single-events-page/SingleEventsPage";
import TicketsPage from "./pages/tickets-page/TicketsPage";

function App() {
  const router = createBrowserRouter([
    { path: `/`, element: <HomePage />, errorElement: <ErrorPage /> },
    { path: `/events`, element: <EventsPage />, errorElement: <ErrorPage /> },
    { path: `/orders`, element: <OrderPage />, errorElement: <ErrorPage /> },
    { path: `/singleevent`, element: <SingleEventsPage />, errorElement: <ErrorPage /> },
    { path: `/tickets`, element: <TicketsPage />, errorElement: <ErrorPage /> },
  ]);

  return (
    <div className="app">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
