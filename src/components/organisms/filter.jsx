import MultiRangeSlider from "multi-range-slider-react";
import { useDispatch, useSelector } from "react-redux";
import { memo } from "react";
import { buttons, buttonsStyle } from "../atoms/buttons/navButtons/buttons";
import NavButtons from "../atoms/buttons/navButtons/navButtons";
import { filterActions } from "../../state/client/filter";
import { convertCurrency } from "../../features/currency/actions";
import CurrencyIcon from "../atoms/currencyIcon";
import { useTranslation } from "react-i18next";

function Filter() {
    
    const { t } = useTranslation();
    
    const filter = useSelector(state => state.filter);
    const ui = useSelector(state => state.ui);
    const dispatch = useDispatch();

    const { selected, rates } = useSelector((state) => state.currency);

    return (
        <aside className="filtermenucon" style={ { display: ui.filterMenu ? "block":"none"} }>
            <section className="filtermenu">
                <GFilter mencheck={filter.gender.men} womencheck={ filter.gender.women } />
                <SizeFilter init={ filter.size.value } min={ 16 } max={ 55 } />
                <PriceFilter from={ filter.price.min } to={ filter.price.max } min={ 0 } max={ convertCurrency(rates[selected], 500) } currencyIcon={ <CurrencyIcon currency={ selected } /> } />
                <ColorFilter colors={ filter.colors  } />
                <section className="resetfilter">
                    <button onClick={ () => { dispatch(filterActions.ResetFilter()) } } className="btn btn-light" style={ { width: "80%" } }>{ t(`store.filter.reset.title`) }</button>
                </section>
                <NavButtons appearance={ buttonsStyle.small } buttons={ [ buttons.mode, buttons.love, buttons.cart, buttons.chat ] } />
            </section>
        </aside>
    )
}

export default memo(Filter);

const GFilter=({mencheck,womencheck})=> { 

    const { t } = useTranslation();

    const dispatch = useDispatch();

    const menselection=() => {
        dispatch(filterActions.SetGender({ men: !mencheck, women: womencheck }));
    }

    const womenselection = () => {
       dispatch(filterActions.SetGender({ men: mencheck, women: !womencheck }));
    }

    return (
        <section className="gfilter">
            <input type="checkbox" checked={ mencheck } onChange={ menselection }/>
            <label htmlFor="gfiltermen">{ t(`store.filter.gender.men`) }</label>
            <br /><br />
            <input  type="checkbox" checked={ womencheck } onChange={ womenselection }/>
            <label htmlFor="gfilterwomen">{ t(`store.filter.gender.women`) }</label>
        </section>
    )
}

const SizeFilter=({ init, min, max }) =>{
    
    const { t } = useTranslation();

    const dispatch = useDispatch();

    const sizechange = (e) => {
        dispatch(filterActions.SetSize({ value: e.currentTarget.value}));
    }

    return (
        <section className="sizefilter">
            <label htmlFor={ "sizefilter" }>{ t(`store.filter.size.title`) }</label>
            <input type="number" value={ init } onChange={ sizechange } minLength={ min } maxLength={ max } max={ max } min={ min } />
            {/*//$ select boxes like color */}
        </section>
    )
}

const PriceFilter=({ from, to, min, max, currencyIcon })=> {

    const { t } = useTranslation();

    const dispatch = useDispatch();

    const handleInput = (e) => {
        dispatch(filterActions.SetPrice({ min: e.minValue, max: e.maxValue }));
    };

    return (
        <section className="pricefilter">
            <label>{ t(`store.filter.price.title`) }</label>
            <br />
            <div className="App">
                <MultiRangeSlider
                    className="storepricerange"
                    barInnerColor="var(--mid)"
                    barRightColor="var(--midlight)"
                    barLeftColor="var(--midlight)"
                    thumbLeftColor="var(--light)"
                    thumbRightColor="var(--light)"
                    canMinMaxValueSame={true}
                    label={ false }
                    labels={ false }
                    ruler={ false }
                    min={ min }
                    max={ max }
                    minValue={ from }
                    maxValue={ to }
                    step={ 1 }
                    onChange={ (e) => { handleInput(e); } }
                />
            </div>
            <div className="pricefilterrangetext">
                <span><bdi>{ from }{currencyIcon}</bdi></span>
                <span><bdi>{ to }{currencyIcon}</bdi></span>
            </div>
        </section>
    )
}

const ColorFilter=({ colors })=> {
    
    const { t } = useTranslation();

    const dispatch = useDispatch();

    const colorSelection = (color, value) => { 
        dispatch(filterActions.SetColors({ color: color, value: value }));
    }

    return (
        <section className="colorfilter">
            <label>{ t(`store.filter.color.title`) }</label>
            <section id="colorfilterpeeker" className="colorfilterpeeker">
                <div className={ !colors.red ? "dropcolor" : " " } style={ { backgroundColor: "red" } } onClick={ colorSelection.bind(null, "red", !colors.red) } value="red"></div>
                <div className={ !colors.white ? "dropcolor" : " " } style={ { backgroundColor: "white" } } onClick={ colorSelection.bind(null, "white", !colors.white) } value="white"></div>
                <div className={ !colors.blue ? "dropcolor" : " " } style={ { backgroundColor: "blue" } } onClick={ colorSelection.bind(null, "blue", !colors.blue) } value="blue"></div>
                <div className={ !colors.green ? "dropcolor":" " } style={ { backgroundColor: "green" } }  onClick={ colorSelection.bind(null, "green", !colors.green) } value="green"></div>
                <div className={ !colors.violet ? "dropcolor":" " } style={ { backgroundColor: "violet" } }  onClick={ colorSelection.bind(null, "violet", !colors.violet) } value="violet"></div>
                <div className={ !colors.black ? "dropcolor":" " } style={ { backgroundColor: "black" } }  onClick={ colorSelection.bind(null, "black", !colors.black) } value="black"></div>
                <div className={ !colors.yellow ? "dropcolor":" " } style={ { backgroundColor: "yellow" } }  onClick={ colorSelection.bind(null, "yellow", !colors.yellow) } value="yellow"></div>
                <div className={ !colors.blueViolet ? "dropcolor":" " } style={ { backgroundColor: "blueViolet" } }  onClick={ colorSelection.bind(null, "blueViolet", !colors.blueViolet) } value="blueviolet"></div>
                <div className={ !colors.brown ? "dropcolor":" " } style={ { backgroundColor: "brown" } }  onClick={ colorSelection.bind(null, "brown", !colors.brown) } value="brown"></div>
                <div className={ !colors.orangered ? "dropcolor":" " } style={ { backgroundColor: "orangered" } }  onClick={ colorSelection.bind(null, "orangered", !colors.orangered) } value="orangered"></div>
            </section>
        </section>
    )
}