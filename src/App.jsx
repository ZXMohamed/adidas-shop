import { BrowserRouter, Outlet, Route, Routes } from "react-router";
import Home from "./components/pages/home/home";
import Store from "./components/pages/store/store";
import Signup from "./components/pages/signup/signup";
import Notfound from "./components/pages/notfound/notfound";
import Product from "./components/pages/product/product";
import ProductDetails from "./components/organisms/productDetails";
import ProductComments from "./components/organisms/productComments";
import { useGetCurrencyRatesQuery } from "./state/server/currencyInfo";
import AuthState from "./components/guards/authState";
import PageLayout from "./components/templates/pageLayout";
import Loved from "./components/pages/loved/loved";


function App() {

  const { isSuccess, isError, isLoading} = useGetCurrencyRatesQuery({ base: "USD" });//$env defaultCurrency //$msgs

  return (
    <BrowserRouter>
      <PageLayout>        
        {/* ui.savespage && <Saves title={ ui.savespagetype } type={ ui.savespagetype } /> */} { /*//$use page instead */}
        <Routes>
          <Route path="/" element={ <AuthState/> }>
            <Route index element={ <Home /> } />
            <Route path="store" element={ <Outlet /> }>
              <Route index element={<Store/>}/>
              <Route path=":slug?/:id" element={ <Product /> }>
                <Route index path="details" element={<ProductDetails/>}/>
                <Route path="comments" element={<ProductComments/>}/>
              </Route>
              <Route path="search" element={<>search page</>}/>
            </Route>
            <Route path="/" element={ <Outlet /> }> {/*require auth*/ }
              {/* <Route path="" element={<>profile</>}/> */}
              <Route path="" element={<>order</>}/>
              <Route path="" element={<>cart</>}/>
              <Route path="loved" element={<Loved/>}/>
            </Route>
            <Route path="about" element={<>about page</>}/>
            <Route path="/" element={ <Outlet /> }> {/*?*/ }
              <Route path="signup" element={<Signup/>}/>
              {/*<Route path="manage_account/:pagefunction" element={<Manageaccount/>}/>*/}{/*forget pass / verify(in require auth) */}
            </Route>
            <Route path="*" element={<Notfound/>}/> 
          </Route>


            {/* <Route path="/" element={<Home/>}/>
            <Route path="/store" element={<Store/>}/>
            <Route path="/store/:Productname" element={<View/>}>
              <Route index element={<ProductDetails/>}/>
              <Route path="view" element={<ProductDetails/>}/>
              <Route path="comments" element={<Productcomments/>}/>
            </Route>
            <Route path="/signup" element={<Signup/>}/>
            <Route path="/manage_account/:pagefunction" element={<Manageaccount/>}/>
            <Route path="/mobile" element={<h1>mobile page</h1>}/>
            <Route path="/contact" element={<h1>contact page</h1>}/>
            <Route path="/about" element={<h1>about page</h1>}/>
            <Route path="*" element={<Notfound/>}/> */}
          </Routes>
        </PageLayout>
    </BrowserRouter>
  );
}

export default App;
