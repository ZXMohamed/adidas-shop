import { memo } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import rateCalculator from "../../utils/rateCalculate";
import { convertCurrency } from "../../features/currency/actions";
import ProductLoveButton from "../atoms/buttons/productLoveButton";
import ProductCartButton from "../atoms/buttons/productCartButton";
import CurrencyIcon from "../atoms/currencyIcon";
import Rate from "../atoms/rate";
import { Boxes, Heart } from "lucide-react";


function Product({ id, data, onClick }) {

    if (!id || !data) return <></>;

    const {rates, selected:selectedCurrency} = useSelector(state => state.currency);

    const goto = useNavigate();
    
    const user = useSelector(state => state.user);
    const filter = useSelector(state => state.filter);

    const handle = useDispatch();
    
    
    const selectProduct = (e) => {
        onClick && onClick();
        // handle((dispatch) => {//$ use external reducers RTK
        //     dispatch({ type: ViewProduct, payload: { id: id, data: data } });
        //     dispatch({ type: EmptyComments });
        // });

        goto({ pathname: "/store/" + data["name"].replaceAll(" ","_") + "/view", search: "?id=" + id });
    }
    
    return (
        <article onClick={() => { data !== true && data.stock >= 1 && selectProduct(); }} className={`relative w-full h-full flex flex-col justify-center items-center overflow-hidden cursor-pointer group ${ data.stock < 1 ? "contrast-50 opacity-70" : "" } `} >
            <img src={data.photos[0]} alt="" className="w-full" />
            <section className="absolute top-[5%] right-3 md:right-[-55px] w-[50px] h-[130px] gap-y-2 sm:gap-y-5 flex flex-col animateMid md:group-hover:right-[5%] " >
                {data.stock >= 1 && (
                <>
                    <ProductLoveButton id={id} user={user.id} />
                    <ProductCartButton id={id} user={user.id} />
                </>
                )}
            </section>
            <section className=" w-full flex justify-between items-center bg-accent py-3 px-2 max-[380px]:px-8 sm:px-10" >
            <section className="flex flex-col justify-center items-start">
                    <h4 className="w-full max-[380px]:text-[20px] sm:text-[16px] lg:text-[20px] 2xl:text-[24px] font-regular text-primary-text capitalize" >{data.name || "Not Found"}</h4>
                    <Rate rate={rateCalculator(data["sum-rate"], data["n-rate"])} />
                    <h5 className="w-full text-price text-[14px] sm:text-[16px] md:text-[18px] 2xl:text-[20px]" >
                        <bdi>{data.price? (<>{convertCurrency(rates[selectedCurrency], data.price)}{" "}<CurrencyIcon currency={selectedCurrency} /></>) : "!"}</bdi>
                    </h5>
            </section>
            <section className="flex gap-2 flex-col items-end ">
                    <div className="text-loved flex max-sm:text-[14px]"><Heart className="max-sm:size-[20px]"/> { data.loved}</div>
                    <div className="text-stock flex max-sm:text-[14px]"><Boxes className="max-sm:size-[20px]"/> { data.stock }</div>
            </section>
            </section>
            { data.stock < 1 &&
                <div className="flex justify-center items-center flex-col text-black pointer-events-none absolute inset-0 z-[100] " >
                    <Boxes size={ "140px" } />
                    <span className="text-[36px]">Out of stock</span>
                </div> }
        </article>
    )
    
}


export default memo(Product);