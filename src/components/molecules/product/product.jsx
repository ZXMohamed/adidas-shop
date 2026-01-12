import { memo } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { EmptyComments, ViewProduct } from "../../../state/events";
import rateCalculator from "../../../utils/rateCalculate";
import { convertCurrency } from "../../../features/currency/convert";
import ProductLoveButton from "./productLoveButton";
import ProductCartButton from "./productCartButton";
import CurrencyIcon from "../../atoms/currencyIcon";


function Product({ id, data, applyfilter = false, onClick }) {

    if (!id || !data) return <></>;

    const {rates, selected:selectedCurrency} = useSelector(state => state.currency);

    const goto = useNavigate();
    
    const user = useSelector(state => state.user);
    const filter = useSelector(state => state.filter);

    const handle = useDispatch();
    
    const checkfilter=()=>{ 
        if (applyfilter) {
            if (!filter.gender[data["category"]]) {
                return false;
            }
            if (filter.size.allsize) { 

            }
            else if(!Object.values(data["size"]).includes(parseInt(filter.size.value))) { 
                return false;
            }
            if (!(data["price"] >= filter.price.min && data["price"] <= filter.price.max)) { 
                return false;
            }

            let colorval = false;
            for (const color of Object.values(data["color"])) { 
                colorval = colorval || filter.colors[color];
            }
            if (!colorval) { 
                return false;
            }
            return true;
        } else { 
            return true;
        }
    }//$improve logic
    
    
    const selectProduct = (e) => {
        onClick && onClick();
        handle((dispatch) => {//$ use external reducers RTK
            dispatch({ type: ViewProduct, payload: { id: id, data: data } });
            dispatch({ type: EmptyComments });
        });

        goto({ pathname: "/store/" + data["name"].replaceAll(" ","_") + "/view", search: "?id=" + id });
    }
    
    return (
        <article onClick={ () => { (data !== true && data["stock"] >= 1) && selectProduct() } } className={ "productbox " + (data["stock"] < 1 || !checkfilter() || data === true ? "inactive":"")} >
            <img width="100%" alt="" src={ data["photos"][0] } />
            { data !== true ? <h5 className="ratebox">{ parseFloat(rateCalculator(data["sum-rate"], data["n-rate"])) }</h5> : <></>}
            <section className="lovecartcon">
                { data["stock"] >= 1 ?
                    <>
                        <ProductLoveButton id={ id } user={ user.id } />
                        <ProductCartButton id={ id } user={ user.id } />
                    </>
                        :
                    <>
                    </>
                }
            </section>
            <section className="namepricecon">
                <h4 className="namebox">{ data["name"] ? data["name"] : "Not Found"}</h4>
                <h5 className="pricebox"><bdi>{ data["price"] ? <>{ convertCurrency(rates[selectedCurrency], data["price"]) } <CurrencyIcon currency={selectedCurrency}/></> : "!" }</bdi></h5>{ /** //$ if currency == selected then no convert */}
            </section>
        </article>
    )
    
}


export default memo(Product);