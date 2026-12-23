import { NavLink, Route, Routes } from "react-router";
import Counter from "./Counter.jsx";
import OrderCount from "./OrderCount.jsx";
import { OrderProvider } from "./OrderContext.jsx";
import HomePage from "./pages/HomePage.jsx";
import MenuPage from "./pages/MenuPage.jsx";
import ItemPage from "./pages/ItemPage.jsx";
import OrderPage from "./pages/OrderPage.jsx";
import NotFound from "./pages/NotFound.jsx";

// One page per address. The nav, the count and the counter stay on every page.
export default function App() {
  return (
    <OrderProvider>
      <nav>
        <NavLink to="/">Home</NavLink> · <NavLink to="/menu">Menu</NavLink> · <NavLink to="/order">Order</NavLink>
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
