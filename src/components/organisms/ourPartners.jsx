import { memo, useEffect, useState } from "react";

import { app } from "../../config/firebaseconfig";
import { get, getDatabase, ref } from "firebase/database";
import { getDownloadURL, listAll, ref as storageref } from "firebase/storage";
import { storage } from "../../config/storageconfig";

const db = getDatabase(app);

const Ourpartners = memo(() => {
    const [parteners, setparteners] = useState([]);

    useEffect(() => {
        get(ref(db, "/Partners")).then((parteners) => {
            const partenersphotourls = [];
            const geturls = async () => {
                for (const partener in parteners.val()) {
                    const partenersphotos = [];
                    const partenerref = storageref(storage, "/partners/" + partener);
                    const content = await listAll(partenerref)
                    for (const item of content.items) {
                        partenersphotos.push(getDownloadURL(item));
                    }
                    const urls = await Promise.all(partenersphotos)
                    urls.map((photo) => {
                        partenersphotourls.push(photo);
                    })
                }
                console.log(partenersphotourls);
                const partenersbox = [];
                partenersphotourls.map((photo, inx) => {
                    partenersbox.push(
                        <div key={ inx } className="d-flex justify-content-center align-items-center">
                            <img src={ photo } alt={ '' } style={ { width: "100%" } } />
                        </div>
                    )
                })
                setparteners(partenersbox);
            }
            geturls()
        })
    }, [])

    return (
        <section className="ourpartnerssec">
            <div className="ourpartnersbg w-100 h-100"></div>
            <section className="ourpartnerscontentland w-100 h-100">
                <section className="ourpartnerscontent h-100 w-100">
                    <div className="stylebar w-100"></div>
                    <section className="ourpartnersheader">
                        <h2>Our Partners</h2>
                    </section>
                    <section id="ourpartners" className="ourpartners">
                        { parteners }
                    </section>
                </section>
            </section>
        </section>
    )
})

export default Ourpartners;