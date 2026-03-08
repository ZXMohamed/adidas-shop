import { BrowserRouter, Outlet, Route, Routes } from "react-router";
import Home from "./components/pages/home/home";
import Store from "./components/pages/store/store";
import Notfound from "./components/pages/notfound/notfound";
import { useGetCurrencyRatesQuery } from "./state/server/currencyInfo";
import AuthState from "./components/guards/authState";
import PageLayout from "./components/templates/pageLayout";


function App() {

  useGetCurrencyRatesQuery({ base: import.meta.env.VITE_CURRENCY });

  return (
    <BrowserRouter>
      <PageLayout>        
        <Routes>
          <Route path="/" element={ <AuthState/> }>
            <Route index element={ <Home /> } />
            <Route path="store" element={ <Outlet /> }>
              <Route index element={<Store/>}/>
            </Route>
            <Route path="*" element={<Notfound/>}/> 
          </Route>
        </Routes>
      </PageLayout>
    </BrowserRouter>
  );
}

export default App;
