import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { filterActions } from "../../../../state/client/filter";
import filterOptions from "../../../../data/filter.json";


const ColorFilter=({ colors })=> {
    
    const { t } = useTranslation();

    const dispatch = useDispatch();

    const colorSelection = (color, value) => { 
        dispatch(filterActions.SetColors({ color: color, value: value }));
    }

    return (
        <section>
            <label className="text-[14px] sm:text-[16px] lg:text-[20px]">{ t(`store.filter.color.title`) }</label>
            <section id="colorfilterpeeker" className="w-[100%] mt-[10px]">
                { filterOptions.colors.map((color, inx) => {
                    return <div key={inx} className={"m-[1px] mx-[3px] w-[20px] sm:w-[30px] h-[20px] sm:h-[30px] border rounded-full inline-block cursor-pointer "+(!colors[color] ? "relative before:block before:w-[100%] before:h-[100%] before:z-[100] before:absolute before:bg-[linear-gradient(220deg,transparent_0%_49.5%,#44546A_50%,var(--color-primary)_64%,transparent_65%_100%),linear-gradient(140deg,transparent_0%_49.5%,#44546A_50%,var(--color-primary)_64%,transparent_65%_100%)]" : " ") } style={ { backgroundColor: color } } onClick={ ()=>{colorSelection(color, !colors[color]) }} value={color.toLowerCase()}/>}
                ) }
            </section>
        </section>
    )
}

export default ColorFilter