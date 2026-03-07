import { memo} from "react";
import { Link } from "react-router";
import rateCalculator from "../../../utils/ratecalculate";
import { useDispatch, useSelector } from "react-redux";
import { selectedProductActions } from "../../../state/client/selectedProduct";
import { convertCurrency } from "../../../features/currency/actions";
import Rate from "../../atoms/rate";
import CurrencyIcon from "../../atoms/currencyIcon";


function SearchItem({ id, name, price, photo, sumRate, nRate }) { 

    if(!id || !name) return <></>;

    const {selected: selectedCurrency , rates} = useSelector((state)=>state.currency)
    const dispatch = useDispatch();

    const selectProduct = () => {
        dispatch(selectedProductActions.ViewProduct({ id, name, price, sumRate, nRate, photo }));
        // dispatch(commentsActions.EmptyComments());
    }

    return (
        <li className="bg-accent-opacity rounded-2xl m-1 hover:bg-accent overflow-hidden backdrop-blur-[3px]" ripple={false} value={ id }>
            <Link onClick={selectProduct} to={ { pathname: "/store/"+name+"/view", search: "?id="+id } } className="flex flex-wrap">
                <img  className="w-22 h-22 rounded-2xl shadow-2xl" alt="name" src={photo} />
                <section className="text-[16px] mx-5 my-3 flex flex-col justify-between">
                    <h4 className="text-primary-text">{name}</h4>
                    <h5 className="text-primary-text">{convertCurrency(rates[selectedCurrency], price)} <bdi><CurrencyIcon currency={selectedCurrency}/></bdi></h5>
                    <Rate rate={parseFloat(rateCalculator(sumRate, nRate))}/>
                </section>
            </Link>
        </li>
    )
}

export default memo(SearchItem);