import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { PropertyDetail } from "./pages/PropertyDetail";
import { SearchResults } from "./pages/SearchResults";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/property/:id",
    Component: PropertyDetail,
  },
  {
    path: "/search",
    Component: SearchResults,
  },
]);
