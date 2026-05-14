import { memo } from "react";
import rateCalculator from "../../utils/rateCalculate";
import ProductLoveButton from "../atoms/buttons/productLoveButton";
import ProductCartButton from "../atoms/buttons/productCartButton";
import CurrencyIcon from "../atoms/currencyIcon";
import Rate from "../atoms/rate";
import { AlertCircle, Boxes, Heart } from "lucide-react";
import { normalize } from "../../utils/normalizeNumbers";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { cn } from "../../lib/utils";


function Product({ data, currency, user, outOfFilter = false, path={}, className }) {
    
    const {t} = useTranslation();

    return (
        <article className="relative overflow-hidden w-full h-full group cursor-pointer rounded-2xl bg-bg">
            <section className="absolute top-[5%] right-3 md:right-[-55px] w-[50px] h-[130px] gap-y-2 sm:gap-y-5 flex flex-col animateMid md:group-hover:right-[5%] " >
                {
                    data.stock >= 1 && (
                        <>
                            <ProductLoveButton id={data.id} user={user} />
                            <ProductCartButton id={data.id} user={user} />
                        </>
                    )
                }
            </section>
            <Link { ...path } className={ cn(`w-full h-full flex flex-col justify-end items-center bg-bg`, (data.stock < 1 || outOfFilter) && "contrast-50 opacity-30", className)} >
                <img src={ data.photos[0] } alt={data.name} className="w-full animateFast rounded-2xl" loading="lazy"/>
                <section className="z-[10] w-full flex justify-between items-center bg-bg py-3 px-2 max-[380px]:px-8 sm:px-6 rounded-2xl transition-[box-Shadow] animateSlow group-hover:shadow-[0px_-10px_20px_rgba(0,0,0,0.05)]" >
                    <section className="flex flex-col justify-center items-start gap-y-2">
                        <h4 className="w-full font-bold max-[380px]:text-[20px] sm:text-[18px] lg:text-[20px] 2xl:text-[24px] font-regular text-primary-text capitalize" >{data.name}</h4>
                        <Rate rate={rateCalculator(data["sum-rate"], data["n-rate"])} />
                        <h5 className="w-full text-price text-[14px] sm:text-[16px] md:text-[18px] 2xl:text-[20px]" >
                        { data.price??<AlertCircle/> } {" "} <bdi><CurrencyIcon currency={currency} /></bdi>
                        </h5>
                    </section>
                    <section className="flex gap-2 flex-col items-end gap-y-4 z-130">
                        <div className="text-loved flex gap-1 max-sm:text-[14px]"><Heart className="max-sm:size-[20px]"/> { normalize(data.loved)}</div>
                        <div className="text-stock flex gap-1 max-sm:text-[14px]"><Boxes className="max-sm:size-[20px]"/> { normalize(data.stock) }</div>
                    </section>
                </section>
                {
                    data.stock < 1 &&
                        <div className="flex justify-center items-center flex-col text-black pointer-events-none absolute inset-0 z-[100] " >
                            <Boxes size={ "140px" } className="size-[100px] sm:size-[140px]" />
                            <span className="text-[18px] sm:text-[24px] lg:text-[36px] text-center">{t(`productCard.outOfStock`)}</span>
                        </div>
                }
            </Link>
        </article>
    )
    
}


export default memo(Product);