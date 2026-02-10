import { useSelector } from "react-redux";
import { Link, useOutletContext } from "react-router";
import rateCalculator from "../../utils/rateCalculate";
import Loading from "../atoms/loading";
import { convertCurrency } from "../../features/currency/actions";
import CurrencyIcon from "../atoms/currencyIcon";
import PhotoViewer from "../molecules/photoViewer";
import ProductRateButton from "../atoms/buttons/productRateButton";
import ProductLoveButton from "../atoms/buttons/productLoveButton";
import ProductCartButton from "../atoms/buttons/productCartButton";
import { Heart, MessageSquareText, Palette, Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import Spinner from "../atoms/spinner";
import { toggleTheme } from "../../theme/theme";
import { normalize } from "../../utils/normalizeNumbers";



function ProductDetails() {

    const { user, product: { product, status: { isSuccess, isLoading, isError } } } = useOutletContext();

    return (
        <>
            { isLoading && <Loading /> }
            { isError && <>error</> }
            {(isSuccess && !product.data) && <>empty</>}
            { product.data &&
                <section className="w-full h-full grid grid-cols-1 xl:grid-cols-[40%_60%] py-2 xs:py-20 xl:py-0  ">
                    <aside className="flex items-center justify-center">
                        <PhotoViewer photos={product.data.photos} alt={product.data.name} />
                    </aside>

                    <aside className="relative flex flex-col gap-y-3 xs:gap-y-6 items-start justify-center pt-10 xs:pt-20 xl:py-20">
                        <h1 className="text-[30px] xs:text-[40px] sm:text-[56px] capitalize text-primary-text ">
                            {product.data.name}
                        </h1>

                        <ProductPrice product={product} />
                        <ProductValues product={product} />

                        <p className="max-h-[180px] w-[70%] overflow-x-hidden text-[14px] sm:text-[17px] text-primary-text">
                            {product.data.description}
                        </p>

                        <section className="flex flex-wrap gap-x-5 max-sm:flex-col max-sm:gap-y-5 max-sm:my-5">
                            <ProductStock product={product} />
                            <ProductColor product={product} />
                            <ProductSize product={product} />
                        </section>

                        <ProductButtons product={product} user={user} />
                    </aside>
                </section>
            }
        </>
    )
}

export default ProductDetails;


function ProductPrice({ product }) {

    const { t } = useTranslation();
    
    const { selected, rates } = useSelector((state) => state.currency);
    
    return (
        <h2 className="text-[16px] xs:text-[18px] sm:text-[22px] text-primary-text">
            {t(`product.details.label.price`)}
            <bdi className="dark:text-price">
                <span className="text-[18px] sm:text-[20px]">
                    { convertCurrency(rates[selected], product.data.price) }
                </span>
                <CurrencyIcon currency={ selected } />
            </bdi>
        </h2>
    )
}
function ProductValues({ product }) {

    const { product: {
        loveCount: { status: { isSuccess: loveCountChanged, isError: cantUpdateLoveCount, isFetching: updateLoveCount, data: loveCount, originalArgs:loveCountLastArgs} },
        rateValue: { status: { isSuccess: rateValueChanged, isError: cantUpdateRateValue, isFetching: updateValueRate, data: rateValue, originalArgs:rateValueLastArgs } }
    } } = useOutletContext();

    return (
        <section className="flex gap-x-5 flex-wrap">
            <h2 className="text-primary-text text-[16px] xs:text-[18px] sm:text-[20px] flex gap-x-1">
                {
                    updateValueRate ?
                        <Spinner color="rate"/>
                        :
                        <><Star size={ 25 } className="dark:text-rate"/> x { (rateValueLastArgs?.id == product.id && rateValueChanged) ? parseFloat(rateCalculator(rateValue["sum-rate"], rateValue["n-rate"])) : parseFloat(rateCalculator(product.data["sum-rate"], product.data["n-rate"])) }</>
                    //*if update or set or remove rate => get rate value from useLazyGetRateQuery() (RTK query) 
                    //*else get product object from (props)
                    //*so when navigate to comments and back again the updated value still updated from db (not fake update)
                }
                {cantUpdateRateValue && <>error</>}
            </h2>
            <h2 className="text-primary-text text-[16px] xs:text-[18px] sm:text-[20px] flex gap-x-1">
                {
                    updateLoveCount ?
                        <Spinner color="secondary"/>
                        :
                        <><Heart size={ 25 } className="dark:text-loved"/> x { normalize((loveCountLastArgs?.id == product.id && loveCountChanged) ? loveCount : product.data.loved) }</>
                    //*if set or remove love => get love value from useLazyGetLoveCountQuery() (RTK query) 
                    //*else get love value from product object from (props)
                    //*so when navigate to comments and back again the updated value still updated from db (not fake update)
                }
                {cantUpdateLoveCount && <>error</>}
            </h2>
        </section>
    )
}
function ProductStock({ product }) {
    const { t } = useTranslation();
    return (
        <h2 className="text-[16px] xs:text-[18px] sm:text-[22px] text-primary-text">
            {t(`product.details.label.stock`)} <span className="text-[16px] xs:text-[18px] sm:text-[22px] dark:text-stock">{ normalize(product.data.stock) }</span>
        </h2>
    )
}
function ProductColor({product}) {
    return (
        <section className="text-primary-text text-[22px] flex items-center flex-wrap gap-[10px]">
            { product.data && Object.values(product.data.color).map((color, inx) => {
                return <div key={ inx } style={ { backgroundColor: color } } title={color} className="h-[20px] w-[20px] rounded-full shadow-2xl"></div>
            }) }
        </section>
    )
}
function ProductSize({product}) {
    return (
        <section className="flex items-center gap-2 text-primary-text flex-wrap">
            { product.data && Object.values(product.data.size).map((size, inx) => {
                return <span key={ inx } title={"size : " + size} className="text-[14px] sm:text-[16px] border px-2">{ size }</span>
            }) }
        </section>
    )
}
function ProductButtons({product, user}) {
  return (
    <section className="absolute xl:top-[8%] ltr:right-0 xl:ltr:right-[6%] rtl:left-0 xl:rtl:left-[6%] min-w-[8%] flex flex-col items-end gap-y-4">
        <button className=" outline-none border-none overflow-hidden rounded-[24px] w-[45px] xs:w-[55px] sm:w-[60px] py-[15px] flex items-center justify-center text-primary-text bg-muted dark:bg-transparent dark:shadow-[5px_5px_20px_#292e3600,_inset_1px_1px_10px_#99afcc55] cursor-pointer" onClick={ () => toggleTheme() }><Palette className="size-[18px] xs:size-[24px] sm:size-[28px]" strokeWidth={ 2 } /></button>
        { product.data?.stock > 0 && 
            <>
                <ProductLoveButton id={ product.id } user={ user.id } size="lg"/>
                <ProductCartButton id={ product.id } user={ user.id } size="lg"/>
                <ProductRateButton id={ product.id } user={ user.id } size="lg"/>
            </>
        }
        <Link to={ `../comments` } className="outline-none border-none overflow-hidden rounded-[24px] w-[45px] xs:w-[55px] py-[15px] sm:w-[60px] sm:py-[15px]  px-[12.453px] flex items-center justify-center text-primary-text bg-muted dark:bg-transparent dark:shadow-[5px_5px_20px_#292e3600,_inset_1px_1px_10px_#99afcc55] cursor-pointer "><MessageSquareText className="size-[18px] xs:size-[24px] sm:size-[28px]" strokeWidth={2} /></Link>
    </section>
  )
}
