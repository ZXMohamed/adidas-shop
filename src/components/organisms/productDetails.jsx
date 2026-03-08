import { Link, useOutletContext } from "react-router";
import rateCalculator from "../../utils/rateCalculate";
import Loading from "../atoms/loading";
import CurrencyIcon from "../atoms/currencyIcon";
import PhotoViewer from "../molecules/photoViewer";
import ProductRateButton from "../atoms/buttons/productRateButton";
import ProductLoveButton from "../atoms/buttons/productLoveButton";
import ProductCartButton from "../atoms/buttons/productCartButton";
import { Heart, MessageSquareText, Palette, Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toggleTheme } from "../../theme/theme";
import { normalize } from "../../utils/normalizeNumbers";
import Label from "../atoms/label";
import useConvertCurrency from "../../hooks/useConvertCurrency";



function ProductDetails() {

    const { t } = useTranslation();

    const { user, details: { id: productId, data: product, isSuccess: productSuccess, isError: productError, isFetching: productLoading, error: productErrorMessage } } = useOutletContext();

    return (
        <>
            { productLoading && <Loading /> }
            {(productSuccess && !productLoading && !product) && <Label title={ t(`label.info`) } message={ t(`product.details.empty`) } className="bg-info" /> }
            { productError && <Label title={ t(`label.error`) } message={ productErrorMessage } className="bg-error" /> }
            { product &&
                <section className="w-full h-full grid grid-cols-1 xl:grid-cols-[40%_60%] py-2 xs:py-20 xl:py-0  ">
                    <aside className="flex items-center justify-center">
                        <PhotoViewer photos={product.photos} alt={product.name} />
                    </aside>

                    <aside className="relative flex flex-col gap-y-3 xs:gap-y-6 items-start justify-center pt-10 xs:pt-20 xl:py-20 ltr:pl-3 rtl:pr-3"> 
                        <h1 className="text-[25px] xs:text-[35px] sm:text-[56px] capitalize text-primary-text ">
                            {product.name}
                        </h1>

                        <ProductPrice price={product.price} />
                        <ProductValues sumRate={ product["sum-rate"] } nRate={ product["n-rate"] } loved={product["loved"]} />

                        <p className="max-h-[180px] w-[70%] overflow-x-hidden text-[14px] sm:text-[17px] text-primary-text">
                            {product.description}
                        </p>

                        <section className="flex flex-wrap gap-x-5 max-sm:flex-col max-sm:gap-y-5 max-sm:my-5">
                            <ProductStock stock={product.stock} />
                            <ProductColor colors={product.color} />
                            <ProductSize sizes={product.size} />
                        </section>

                        <ProductButtons product={ productId } stock={ product.stock } user={user} />
                    </aside>
                </section>
            }
        </>
    )
}

export default ProductDetails;



function ProductPrice({price}) {

    const { t } = useTranslation();
    
    const { currency, amount } = useConvertCurrency().convertCurrency(price);
    
    return (
        <h2 className="text-[16px] xs:text-[18px] sm:text-[22px] text-primary-text">
            {t(`product.details.label.price`)}
            <span className="text-[18px] sm:text-[20px]">{ amount }</span>
            <bdi className="dark:text-price">
                <CurrencyIcon currency={ currency } />
            </bdi>
        </h2>
    )
}
function ProductValues({sumRate, nRate, loved}) {

    return (
        <section className="flex gap-x-5 flex-wrap">
            <h2 className="text-primary-text text-[16px] xs:text-[18px] sm:text-[20px] flex gap-x-1">
                <><Star size={ 25 } className="dark:text-rate"/> x { parseFloat(rateCalculator(sumRate, nRate)) }</>
            </h2>
            <h2 className="text-primary-text text-[16px] xs:text-[18px] sm:text-[20px] flex gap-x-1">
                <><Heart size={ 25 } className="dark:text-loved"/> x { normalize(loved) }</>
            </h2>
        </section>
    )
}
function ProductStock({stock}) {
    const { t } = useTranslation();
    return (
        <h2 className="text-[16px] xs:text-[18px] sm:text-[22px] text-primary-text">
            {t(`product.details.label.stock`)} <span className="text-[16px] xs:text-[18px] sm:text-[22px] dark:text-stock">{ normalize(stock) }</span>
        </h2>
    )
}
function ProductColor({colors}) {
    return (
        <section className="text-primary-text text-[22px] flex items-center flex-wrap gap-[10px]">
            { colors.map((color, inx) => {
                return <div key={ inx } style={ { backgroundColor: color } } title={color} className="h-[20px] w-[20px] rounded-full shadow-2xl"></div>
            }) }
        </section>
    )
}
function ProductSize({sizes}) {
    return (
        <section className="flex items-center gap-2 text-primary-text flex-wrap">
            { Object.values(sizes).map((size, inx) => {
                return <span key={ inx } title={"size : " + size} className="text-[14px] sm:text-[16px] border px-2">{ size }</span>
            }) }
        </section>
    )
}
function ProductButtons({ stock, product, user}) {
  return (
    <section className="absolute xl:top-[8%] ltr:right-0 xl:ltr:right-[6%] rtl:left-0 xl:rtl:left-[6%] min-w-[8%] flex flex-col items-end gap-y-4">
        <button className="roundedSquareButton" onClick={ () => toggleTheme() }><Palette className="size-[18px] xs:size-[24px] sm:size-[28px]" strokeWidth={ 2 } /></button>
        <ProductLoveButton id={ product } user={ user.id } size="lg"/>
        {
            stock > 0 && 
            <ProductCartButton id={ product } user={ user.id } size="lg" />
        }
        <ProductRateButton id={ product } user={ user.id } size="lg"/>
        <Link to={ `../comments` } className="roundedSquareButton"><MessageSquareText className="size-[18px] xs:size-[24px] sm:size-[28px]" strokeWidth={2} /></Link>
    </section>
  )
}
