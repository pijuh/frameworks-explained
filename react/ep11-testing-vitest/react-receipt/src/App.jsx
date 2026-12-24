import { NavLink, Route, Routes } from "react-router";
import Counter from "./Counter.jsx";
import OrderCount from "./OrderCount.jsx";
import { OrderProvider } from "./OrderContext.jsx";
import HomePage from "./pages/HomePage.jsx";
import MenuPage from "./pages/MenuPage.jsx";
import ItemPage from "./pages/ItemPage.jsx";
import OrderPage from "./pages/OrderPage.jsx";
import NotFound from "./pages/NotFound.jsx";

// The same pages as React #9. Styling now comes from Tailwind classes in className.
export default function App() {
  return (
    <OrderProvider>
      <nav className="flex gap-4 bg-violet-700 p-4 text-white">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/menu">Menu</NavLink>
        <NavLink to="/order">Order</NavLink>
      </nav>
      <OrderCount />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/menu/:id" element={<ItemPage />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Counter />
    </OrderProvider>
  );
}
