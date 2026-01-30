import { Fragment } from "react";

import Login from "../../organisms/login/login";
import Welcome from "../../organisms/welcome";
import About from "../../organisms/about";
import OurService from "../../organisms/ourService";
import LastProducts from "../../organisms/lastProducts";
import NewProduct from "../../organisms/newProduct";
import OurPartners from "../../organisms/ourPartners";
import Loading from "../../atoms/loading";



function Home() {

    return (
        <Fragment>
            <Login />
            <Welcome/>
            <About />
            <OurService />
            <LastProducts />
            <NewProduct />
            <OurPartners />
        </Fragment>
    )
}

export default Home;