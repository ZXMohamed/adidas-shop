import { BrowserRouter, Outlet, Route, Routes } from "react-router";
import Home from "./components/pages/home/home";
// import Store from "./components/pages/store/store";
// import ProductComments from "./components/organisms/comment/productcomments";
// import Signup from "./components/pages/signup/signup";
import Notfound from "./components/pages/notfound/notfound";
// import ProductDetails from "./components/organisms/productDetails";
// import View from "./components/pages/productDetails/productDetails";
import { useGetCurrencyRatesQuery } from "./state/server/currencyInfo";
import AuthState from "./components/guards/authState";
import PageLayout from "./components/templates/pageLayout";
import { setDocumentLanguageAttributes } from "./utils/documentLanguage";


function App() {

  const { isSuccess, isError, isLoading } = useGetCurrencyRatesQuery({ base: import.meta.env.VITE_CURRENCY });//$msgs
  // setDocumentLanguageAttributes(i18n.language);

  return (
    <BrowserRouter>
      <PageLayout>        
        {/* ui.savespage && <Saves title={ ui.savespagetype } type={ ui.savespagetype } /> */} { /*//$use page instead */}
        <Routes>
          <Route path="/" element={ <AuthState/> }> { /*//$user state + validation email */ }
            <Route index element={ <Home /> } />
            {/* <Route path="/store" element={ <><Outlet /></> }>
              <Route index element={<Store/>}/>
              <Route path=":slug?/:id" element={ <View /> }>
                <Route path="details" element={<ProductDetails/>}/>
                <Route path="comments" element={<ProductComments/>}/>
              </Route>
              <Route path="search" element={<>search page</>}/>
            </Route> */}
            {/*require auth*/ }
            {/* <Route path="/" element={ <><Outlet /></> }> 
              <Route path="" element={<>profile</>}/>
              <Route path="" element={<>order</>}/>
              <Route path="" element={<>cart</>}/>
              <Route path="" element={<>loved</>}/>
            </Route> */}
            {/* <Route path="/about" element={ <h1>about page</h1> } /> */}
            {/*?*/ }
            {/* <Route path="/" element={ <><Outlet /></> }> 
              <Route path="signup" element={<Signup/>}/>
            </Route> */}
            <Route path="*" element={<Notfound/>}/> 
          </Route>
        </Routes>
        </PageLayout>
    </BrowserRouter>
  );
}

export default App;
