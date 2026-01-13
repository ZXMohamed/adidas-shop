import { BrowserRouter, Outlet, Route, Routes } from "react-router";
import Home from "./components/pages/home/home";
import Store from "./components/pages/store/store";
import Productcomments from "./components/organisms/comment/productcomments";
import Signup from "./components/pages/signup/signup";
import Notfound from "./components/pages/notfound/notfound";
import ProductDetails from "./components/organisms/productDetails";
import View from "./components/pages/productDetails/productDetails";
import { useGetCurrencyRatesQuery } from "./state/server/currencyInfo";
import AuthState from "./components/guards/authState";
import PageLayout from "./components/templates/pageLayout";


function App() {

  const { isSuccess, isError, isLoading} = useGetCurrencyRatesQuery({ base: "USD" });//$env defaultCurrency //$msgs

  return (
    <BrowserRouter>
      <PageLayout>        
        {/* ui.savespage && <Saves title={ ui.savespagetype } type={ ui.savespagetype } /> */} { /*//$use page instead */}
        <Routes>
          <Route path="/" element={ <AuthState/> }> { /*//$user state + validation email */ }
            <Route index element={ <Home /> } />
            <Route path="/store" element={ <><Outlet /></> }>
              <Route index element={<Store/>}/>
              <Route path=":slug?/:id" element={ <View /> }>
                <Route path="details" element={<ProductDetails/>}/>
                <Route path="comments" element={<Productcomments/>}/>
              </Route>
              <Route path="search" element={<>search page</>}/>
            </Route>
            <Route path="/" element={ <><Outlet /></> }> {/*require auth*/ }
              <Route path="" element={<>profile</>}/>
              <Route path="" element={<>order</>}/>
              <Route path="" element={<>cart</>}/>
              <Route path="" element={<>loved</>}/>
            </Route>
            <Route path="/about" element={<h1>about page</h1>}/>
            <Route path="/" element={ <><Outlet /></> }> {/*?*/ }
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
