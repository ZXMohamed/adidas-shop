import { BrowserRouter, Outlet, Route, Routes } from "react-router";
import Footer from "./components/organisms/footer";
import Home from "./components/pages/home/home";
import Store from "./components/pages/store/store";
import Productcomments from "./components/organisms/comment/productcomments";
import Signup from "./components/pages/signup/signup";
import Manageaccount from "./components/pages/manageaccount/manageaccount";
import Saves from "./components/molecules/float/saves";
import { useDispatch, useSelector } from "react-redux";
import { Authchanges } from "./features/Auth/user";
import Notfound from "./components/pages/notfound/notfound";
import Pathlistener from "./components/guards/listener/pathlistener";
import { Toast,ToastBody,ToastHeader } from "reactstrap";
import { ToggleToast } from "./state/events";
import ProductDetails from "./components/organisms/productDetails";
import View from "./components/pages/productDetails/productDetails";
import { useGetCurrencyRatesQuery } from "./state/server/currencyInfo";
import Navbar from "./components/organisms/navbar/navbar";


function App() {

  const { isSuccess, isError, isLoading} = useGetCurrencyRatesQuery({ base: "USD" });//$env defaultCurrency //$msgs

  const ui = useSelector(store => store.ui);
  const handle = useDispatch();

  const closetoast = () => {
    handle((dispatch) => {
      dispatch({
        type: ToggleToast,
        payload: {
          value: false,
          text: "",
          title: ""
        }
      })
    })
  }

  return (
      <BrowserRouter>
        <Navbar />
        <Authchanges/>{/*//$use is auth guard */}
      { ui.savespage && <Saves title={ ui.savespagetype } type={ ui.savespagetype } /> } { /*//$use page instead */}
        <Pathlistener/> {/*//$use valid email guard */}
        <Toast isOpen={ ui.toast } style={{position:"fixed",top:"0px",right:"0",zIndex:"100"}}>{ /*//$fix timer + stack + use swal */}
          <ToastHeader icon="secondary" toggle={ closetoast }>
          { ui.toasttitle }
          </ToastHeader>
          <ToastBody>
          { ui.toasttext }
          </ToastBody>
        </Toast>
      <Routes>
        
        <Route path="/" element={ <><Outlet /></> }> { /*//$validation email */ }
          <Route index element={ <Home /> } />
          <Route path="/store" element={ <><Outlet /></> }>
            <Route index element={<Store/>}/>
            <Route path=":slug?/:id" element={ <View /> }>
              <Route path="details" element={<ProductDetails/>}/>
              <Route path="comments" element={<Productcomments/>}/>
            </Route>
          </Route>
          <Route path="/" element={ <><Outlet /></> }>
            <Route path="signup" element={<Signup/>}/>
            <Route path="manage_account/:pagefunction" element={<Manageaccount/>}/>
          </Route>
          <Route path="/about" element={<h1>about page</h1>}/>
        </Route>
        <Route path="*" element={<Notfound/>}/> 

        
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
        <Footer/>
      </BrowserRouter>
  );
}

export default App;
