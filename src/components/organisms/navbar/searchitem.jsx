import { memo} from "react";
import { Link } from "react-router";
import rateCalculator from "../../../utils/ratecalculate";
import { useDispatch, useSelector } from "react-redux";
import { DropdownItem } from "reactstrap";
import { selectedProductActions } from "../../../state/client/product";
import { commentsActions } from "../../../state/client/comments";
import { convertCurrency } from "../../../features/currency/convert";
import Rate from "../../atoms/rate";
import CurrencyIcon from "../../atoms/currencyIcon";


function SearchItem({ id, name, price, photo, sumRate, nRate }) { 

    if(!id || !name) return <></>;

    const {selected: selectedCurrency , rates} = useSelector((state)=>state.currency)
    const dispatch = useDispatch();

    const selectproduct = () => {
        dispatch(selectedProductActions.ViewProduct({ id: id, data: { id, name, price, sumRate, nRate }, photos: photo }));
        dispatch(commentsActions.EmptyComments());
    }

    return (
        <DropdownItem className="dropdown-item" value={ id }>
            <Link onClick={selectproduct} to={ { pathname: "/store/"+name+"/view", search: "?id="+id } } className="dropdown-item searchdropdownitem">
                <img alt="" width="76.11px" src={photo} />
                <section>
                    <h4>{name}</h4>
                    <h5><bdi>{convertCurrency(rates[selectedCurrency], price)} <CurrencyIcon currency={selectedCurrency}/></bdi></h5>
                    <Rate rate={parseFloat(rateCalculator(sumRate, nRate))}/>
                </section>
            </Link>
        </DropdownItem>
    )
}

export default memo(SearchItem);