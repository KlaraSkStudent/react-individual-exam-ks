import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/pagination";
// import { Pagination } from "swiper/modules";
import HomePage from "./pages/home-page/HomePage";
import ErrorPage from "./pages/error-page/ErrorPage";
import EventsPage from "./pages/events-page/EventsPage";
import OrderPage from "./pages/order-page/OrderPage";
import SingleEventsPage from "./pages/single-events-page/SingleEventsPage";
import TicketsPage from "./pages/tickets-page/TicketsPage";
import RootLayout from "./layout/RootLayout";

// * I RootLayout specificeras vilka element som ska finnas på alla sidor, t ex navigationen. Via Outlet skickas alla barn till föräldern RootLayout in i ett mainelement.
function App() {
  const router = createBrowserRouter([
    {
      path: `/`,
      element: <RootLayout />,
      errorElement: <ErrorPage />,
      children: [
        { path: "/", element: <HomePage /> },
        { path: "/events", element: <EventsPage /> },
        { path: "/orders", element: <OrderPage /> },
        { path: "/singleevent", element: <SingleEventsPage /> },
        { path: "/tickets", element: <TicketsPage /> },
      ],
    },
  ]);

  return (
    <div className="app">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
