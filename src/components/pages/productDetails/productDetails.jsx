import { useEffect, useState } from "react";
import { Outlet, useNavigate, useParams, useSearchParams } from "react-router";


function ProductDetails() {

    const [search] = useSearchParams();
    const param = useParams();
    const goto = useNavigate();

    const [load, setload] = useState(false);
        
    useEffect(() => {
        if (search.get("id") != null && search.get("id") != "" && param.Productname != undefined) {
            setload(true);
        } else { 
            goto("/notfound");
        }
    }, [])
    
    return (
        <section className="productshowcon">
            <section className="productshow productshowanimat">
                {load&&<Outlet />}
            </section>
        </section>
    )
}

export default ProductDetails;