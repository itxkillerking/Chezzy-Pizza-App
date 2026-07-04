import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home/Home';
import Menu from '../pages/Menu/Menu';
import PizzaDetails from '../pages/PizzaDetails/PizzaDetails';
import Cart from '../pages/Cart/Cart';
import Checkout from '../pages/Checkout/Checkout';
import NotFound from '../pages/NotFound/NotFound';

// All app routes defined in one place
function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/pizza/:id" element={<PizzaDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRouter;
