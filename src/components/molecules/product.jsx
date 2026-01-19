import { memo } from "react";
import { useSelector } from "react-redux";
import rateCalculator from "../../utils/rateCalculate";
import { convertCurrency } from "../../features/currency/actions";
import ProductLoveButton from "../atoms/buttons/productLoveButton";
import ProductCartButton from "../atoms/buttons/productCartButton";
import CurrencyIcon from "../atoms/currencyIcon";


function Product({ id, data, outOfFilter = false, onClick }) {

    if (!id || !data) return <></>;

    const {rates, selected:selectedCurrency} = useSelector(state => state.currency);
    
    const user = useSelector(state => state.user);

    
    return (
        <article onClick={ () => onClick(id, data) } className={ "productbox " + (data["stock"] < 1 || outOfFilter ? "inactive":"")} >
            <img width="100%" alt="" src={ data["photos"][0] } />
            { data !== true ? <h5 className="ratebox">{ parseFloat(rateCalculator(data["sum-rate"], data["n-rate"])) }</h5> : <></>}
            <section className="lovecartcon">
                { data["stock"] >= 1 &&
                    <>
                        <ProductLoveButton id={ id } user={ user.id } size="sm"/>
                        <ProductCartButton id={ id } user={ user.id } size="sm"/>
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