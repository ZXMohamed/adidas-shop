import { BrowserRouter, Outlet, Route, Routes } from "react-router";
import Home from "./components/pages/home/home";
import Store from "./components/pages/store/store";
import Notfound from "./components/pages/notfound/notfound";
import { useGetCurrencyRatesQuery } from "./state/server/currencyInfo";
import AuthState from "./components/guards/authState";
import PageLayout from "./components/templates/pageLayout";
import Product from "./components/pages/product/product";
import ProductDetails from "./components/organisms/productDetails";
import ProductComments from "./components/organisms/productComments";
import Loved from "./components/pages/loved/loved";
import RequireAuth from "./components/guards/requireAuth";
import Signup from "./components/pages/signup/signup";
import ForgetPassword from "./components/pages/forgetPassword/forgetPassword";
import Cart from "./components/pages/cart/cart";
import Orders from "./components/pages/orders/orders";


function App() {

  useGetCurrencyRatesQuery({ base: import.meta.env.VITE_CURRENCY });

  return (
    <BrowserRouter>
      <PageLayout>
        <Routes>
          <Route path="/" element={ <AuthState /> }>
            <Route index element={<Home/>}/>
            <Route path="store" element={ <Outlet /> }>
              <Route index element={<Store/>}/>
              <Route path=":slug?/:id" element={ <Product /> }>
                <Route index path="details" element={<ProductDetails />}/>
                <Route path="comments" element={<ProductComments/>}/>
              </Route>
            </Route>
            <Route element={ <RequireAuth/> }>
              <Route path="orders" element={<Orders/>}/>
              <Route path="cart" element={<Cart/>}/>
              <Route path="loved" element={<Loved/>}/>
            </Route>
            <Route path="/" element={ <Outlet /> }>
              <Route path="signup" element={ <Signup /> } />
              <Route path="forget_password" element = {<ForgetPassword/>}/>
            </Route>
            <Route path="*" element={<Notfound/>}/> 
          </Route>

          </Routes>
      </PageLayout>
    </BrowserRouter>
  );
}

export default App;
