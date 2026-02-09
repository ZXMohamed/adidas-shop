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
// import { Spinner } from "reactstrap";
import { useTranslation } from "react-i18next";
import Spinner from "../atoms/spinner";
import { toggleTheme } from "../../theme/theme";


function ProductDetails() {

    const { user, product: { product, status: { isSuccess, isLoading, isError } } } = useOutletContext();

    return (
        <>
            { isLoading && <Loading /> }
            { isError && <>error</> }
            {(isSuccess && !product.data) && <>empty</>}
            { product.data &&
                <section className="content row">
                    <aside className="productphotos col-12 col-xl-5 d-flex justify-content-center align-items-center">
                        <PhotoViewer photos={ product.data.photos } alt={product.data.name}/>
                    </aside>
                    <aside className="productdata col-12 col-xl-7 position-relative">
                        <h1 className="productname">{ product.data.name }</h1>
                        <ProductPrice product={product}/>
                        <ProductValues product={product}/>
                        <p className="productdiscription">{ product.data.description }</p>
                        <section className="control">
                            <ProductStock product={product}/>
                            <ProductColor product={product}/>
                            <ProductSize product={product}/>
                        </section>
                        <ProductButtons product={product} user={user}/>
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
        <h2 className="productprice">
            {t(`product.details.label.price`)}
            <bdi>
                <span className="productpricevalue">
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
        <section className="ratelovecon">
            <h2 className="productrate">
                {
                    updateValueRate ?
                        <Spinner color="secondary"/>
                        :
                        <><Star size={ 25 } /> x { (rateValueLastArgs?.id == product.id && rateValueChanged) ? parseFloat(rateCalculator(rateValue["sum-rate"], rateValue["n-rate"])) : parseFloat(rateCalculator(product.data["sum-rate"], product.data["n-rate"])) }</>
                    //*if update or set or remove rate => get rate value from useLazyGetRateQuery() (RTK query) 
                    //*else get product object from (props)
                    //*so when navigate to comments and back again the updated value still updated from db (not fake update)
                }
                {cantUpdateRateValue && <>error</>}
            </h2>
            <h2 className="productlove">
                {
                    updateLoveCount ?
                        <Spinner color="danger" size="sm">Loading...</Spinner>
                        :
                        <><Heart size={ 25 } /> x { (loveCountLastArgs?.id == product.id && loveCountChanged) ? loveCount : product.data.loved }</>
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
        <h2 className="productstock">
            {t(`product.details.label.stock`)} <span className="productstockvalue">{ product.data.stock }</span>
        </h2>
    )
}
function ProductColor({product}) {
    return (
        <section className="color">
            { product.data && Object.values(product.data.color).map((color, inx) => {
                return <div key={ inx } style={ { backgroundColor: color } } title={color}></div>
            }) }
        </section>
    )
}
function ProductSize({product}) {
    return (
        <section className="size">(EU)
            { product.data && Object.values(product.data.size).map((size, inx) => {
                return <div key={ inx } title={"size : " + size}> : { size }</div>
            }) }
        </section>
    )
}
function ProductButtons({product, user}) {
  return (
    <section className="sidebuttonscon">
        <button className="sidebutton mode" onClick={ () => toggleTheme() }><Palette size={28} strokeWidth={2}/></button>
        { product.data?.stock > 0 && 
            <>
                <ProductLoveButton id={ product.id } user={ user.id } size="lg"/>
                <ProductCartButton id={ product.id } user={ user.id } size="lg"/>
                <ProductRateButton id={ product.id } user={ user.id } size="lg"/>
            </>
        }
        <Link to={ `../comments` } className="sidebutton"><MessageSquareText size={28} strokeWidth={2} /></Link>
    </section>
  )
}
