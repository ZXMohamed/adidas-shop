import { memo} from "react";
import { Link } from "react-router";
import rateCalculator from "../../../utils/ratecalculate";
import Rate from "../../atoms/rate";
import CurrencyIcon from "../../atoms/currencyIcon";
import { AlertCircle } from "lucide-react";


function SearchItem({ id, name, price, photo, currency, sumRate, nRate, path }) { 

    return (
        <li className="bg-accent-opacity rounded-2xl m-1 hover:bg-accent overflow-hidden" ripple={ false } value={ id }>
            <Link { ...path } className="flex flex-wrap items-center">
                <img src={ photo } alt={ name } loading="lazy" className="w-15 xs:w-22 h-15 xs:h-22 rounded-2xl shadow-2xl" />
                <section className="mx-2 lg:mx-5 my-3 flex flex-col justify-between">
                    <h4 className="text-primary-text text-[14px] min-[1100px]:text-[16px]">{ name }</h4>
                    <h5 className="text-primary-text text-[14px] min-[1100px]:text-[16px]">{ price ?? <AlertCircle /> } <bdi><CurrencyIcon currency={ currency } /></bdi></h5>
                    <Rate rate={ parseFloat(rateCalculator(sumRate, nRate)) } />
                </section>
            </Link>
        </li>
    )
}

export default memo(SearchItem);