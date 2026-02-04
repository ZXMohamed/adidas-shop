import { memo } from "react";
import { useSelector } from "react-redux";
import rateCalculator from "../../utils/rateCalculate";
import { convertCurrency } from "../../features/currency/actions";
import ProductLoveButton from "../atoms/buttons/productLoveButton";
import ProductCartButton from "../atoms/buttons/productCartButton";
import CurrencyIcon from "../atoms/currencyIcon";
import Rate from "../atoms/rate";
import { Boxes, Heart } from "lucide-react";
import { normalize } from "../../utils/normalizeNumbers";


function Product({ id, data, outOfFilter = false, onClick }) {console.log("sss");

    if (!id || !data) return <></>;

    const {rates, selected:selectedCurrency} = useSelector(state => state.currency);
    
    const user = useSelector(state => state.user);

    
    return (

        <article onClick={() => onClick(id, data)} className={`relative w-full h-full flex flex-col justify-end items-center rounded-[20px] bg-white overflow-hidden cursor-pointer group ${ data.stock < 1 || outOfFilter ? "contrast-50 opacity-30" : "" } `} >
            <img src={ data.photos[0] } alt={data.name} className="w-full hover:scale-150 animateFast" />
            <section className="absolute top-[5%] right-3 md:right-[-55px] w-[50px] h-[130px] gap-y-2 sm:gap-y-5 flex flex-col animateMid md:group-hover:right-[5%] " >
                {data.stock >= 1 && (
                <>
                    <ProductLoveButton id={id} user={user.id} />
                    <ProductCartButton id={id} user={user.id} />
                </>
                )}
            </section>
            <section className="z-[10] w-full flex justify-between items-center bg-accent py-3 px-2 max-[380px]:px-8 sm:px-10" >
                <section className="flex flex-col justify-center items-start gap-y-2">
                        <h4 className="w-full font-bold max-[380px]:text-[20px] sm:text-[16px] lg:text-[20px] 2xl:text-[24px] font-regular text-primary-text capitalize" >{data.name}</h4>
                        <Rate rate={rateCalculator(data["sum-rate"], data["n-rate"])} />
                        <h5 className="w-full text-price text-[14px] sm:text-[16px] md:text-[18px] 2xl:text-[20px]" >
                        <bdi>{ data.price ? (<>{ (data["currency"] != selectedCurrency ? convertCurrency(rates[selectedCurrency], data.price) : data["price"]) } {" "}<CurrencyIcon currency={selectedCurrency} /></>) : "!"}</bdi>{ /** //$ if currency == selected then no convert */}
                        </h5>
                </section>
                <section className="flex gap-2 flex-col items-end gap-y-4 z-130">
                        <div className="text-loved flex gap-1 max-sm:text-[14px]"><Heart className="max-sm:size-[20px]"/> { normalize(data.loved)}</div>
                        <div className="text-stock flex gap-1 max-sm:text-[14px]"><Boxes className="max-sm:size-[20px]"/> { normalize(data.stock) }</div>
                </section>
            </section>
            { data.stock < 1 &&
                <div className="flex justify-center items-center flex-col text-black pointer-events-none absolute inset-0 z-[100] " >
                    <Boxes size={ "140px" } className="size-[100px] sm:size-[140px]" />
                    <span className="text-[24px] sm:text-[36px] text-center">Out of stock</span>
                </div> }
        </article>
    )
    
}


export default memo(Product);