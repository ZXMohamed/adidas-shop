import { memo} from "react";
import rateCalculator from "../../../utils/rateCalculate";
import { useSelector } from "react-redux";
import { DropdownItem } from "reactstrap";
import { convertCurrency } from "../../../features/currency/actions";
import Rate from "../../atoms/rate";
import CurrencyIcon from "../../atoms/currencyIcon";


function SearchItem({ id, data, onClick }) { 

    if(!id || !data) return <></>;

    const {selected: selectedCurrency , rates} = useSelector((state)=>state.currency)

    return (
        <DropdownItem className="dropdown-item" value={ id }>
            <div onClick={()=>onClick(id,data)} className="dropdown-item searchdropdownitem">
                <img alt="" width="76.11px" src={data["photos"][0]} />
                <section>
                    <h4>{data["name"]}</h4>
                    <h5><bdi>{convertCurrency(rates[selectedCurrency], data["price"])} <CurrencyIcon currency={selectedCurrency}/></bdi></h5>
                    <Rate rate={parseFloat(rateCalculator(data["sum-rate"], data["n-rate"]))}/>
                </section>
            </div>
        </DropdownItem>
    )
}

export default memo(SearchItem);