import { BrowserRouter, Outlet, Route, Routes } from "react-router";
import Notfound from "./components/pages/notfound/notfound";
import { useGetCurrencyRatesQuery } from "./state/server/currencyInfo";
import AuthState from "./components/guards/authState";
import PageLayout from "./components/templates/pageLayout";
import Loved from "./components/pages/loved/loved";
import RequireAuth from "./components/guards/requireAuth";
import { Home } from "lucide-react";


function App() {

  const { isSuccess, isError, isLoading} = useGetCurrencyRatesQuery({ base: "USD" });//$env defaultCurrency //$msgs

  return (
    <BrowserRouter>
      <PageLayout>        

        <Routes>
          <Route path="/" element={ <AuthState/> }>
            <Route index element={ <Home /> } />
            {/* <Route path="store" element={ <Outlet /> }>
              <Route index element={<Store/>}/>
              <Route path=":slug?/:id" element={ <Product /> }>
                <Route index path="details" element={<ProductDetails/>}/>
                <Route path="comments" element={<ProductComments/>}/>
              </Route>
              <Route path="search" element={<>search page</>}/>
            </Route> */}
            <Route element={ <RequireAuth/> }>
              {/* <Route path="" element={<>profile</>}/> */}
              {/* <Route path="" element={<>order</>}/>
              <Route path="" element={<>cart</>}/> */}
              <Route path="loved" element={<Loved/>}/>
            </Route>
            {/* <Route path="about" element={<>about page</>}/> */}
            {/* <Route path="/" element={ <Outlet /> }>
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
