import { Fragment, useEffect, useState } from "react";

import { app } from "../../../config/firebaseconfig";
import { get, getDatabase, ref } from "firebase/database";
import { getDownloadURL, listAll, ref as storageref } from "firebase/storage";
import { storage } from "../../../config/storageconfig";

import Login from "../../organisms/login";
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
    const [addsphotos, setaddsphotos] = useState([]);

    useEffect(() => {

        get(ref(db, "/adds")).then((adds) => {
            setadds(adds.val())
        })


        const getmedia = async () => {
            const newmodelphotoref = storageref(storage, "/adds/newmodel/photo");
            const photores = await listAll(newmodelphotoref);
            let urls = []
            for (const item of photores.items) {
                urls.push(getDownloadURL(item));
            }
            const newmodelvideoref = storageref(storage, "/adds/newmodel/video/video");
            const videores = await listAll(newmodelvideoref);
            for (const item of videores.items) {
                urls.push(getDownloadURL(item));
            }
            Promise.all(urls).then((urls) => {
                setaddsphotos(urls);
            })
        }
        getmedia();

    }, []);

    return (
        <Fragment>
            <Login adds={ addsphotos } />
            <Welcome/>
            <About />
            <Ourservice />
            <Serviceaccordion />
            <Lastproducts />
            <Newproduct adds={ adds } addsphotos={ addsphotos } />
            <PartenrsSecHeader />
            <Ourpartners />
        </Fragment>
    )
}

export default Home;