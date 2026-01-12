import { Fragment, useEffect, useState } from "react";

import { app } from "../../../config/firebaseconfig";
import { get, getDatabase, ref } from "firebase/database";

import Login from "../../organisms/login/login";
import Welcome from "../../organisms/welcome";
import About from "../../organisms/about";
import Ourservice from "../../organisms/ourService";
import Serviceaccordion from "../../organisms/serviceAccordion";
import Lastproducts from "../../organisms/lastProducts";
import Newproduct from "../../organisms/newProduct";
import PartenrsSecHeader from "../../organisms/partenrsSecHeader";
import Ourpartners from "../../organisms/ourPartners";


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
            <Ourservice />
            <Serviceaccordion />
            <Lastproducts />
            <Newproduct adds={ adds } />
            <PartenrsSecHeader />
            <Ourpartners />
        </Fragment>
    )
}

export default Home;