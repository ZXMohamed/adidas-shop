import { Fragment, useEffect, useState } from "react";

import { app } from "../../../config/firebaseconfig";
import { get, getDatabase, ref } from "firebase/database";

import Login from "../../organisms/login/login";
import Welcome from "../../organisms/welcome";
import About from "../../organisms/about";
import OurService from "../../organisms/ourService";
import ServiceAccordion from "../../organisms/serviceAccordion";
import LastProducts from "../../organisms/lastProducts";
import NewProduct from "../../organisms/newProduct";
import PartnersSecHeader from "../../organisms/partnersSecHeader";
import OurPartners from "../../organisms/ourPartners";


const db = getDatabase(app);

function Home() {

    const [adds, setadds] = useState({});

    useEffect(() => {

        get(ref(db, "/adds")).then((adds) => {
            setadds(adds.val())
        })

    }, []);

    return (
        <Fragment>
            <Login adds={ adds } />
            <Welcome/>
            <About />
            <OurService />
            <ServiceAccordion />
            <LastProducts />
            <NewProduct adds={ adds } />
            <PartnersSecHeader />
            <OurPartners />
        </Fragment>
    )
}

export default Home;