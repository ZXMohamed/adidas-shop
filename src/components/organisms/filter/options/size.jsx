import { useDispatch } from "react-redux";
import { filterActions } from "../../../../state/client/filter";
import { useTranslation } from "react-i18next";

const SizeFilter=({ init, min, max }) =>{
    
    const { t } = useTranslation();

    const dispatch = useDispatch();

    const sizeChange = (e) => {
        dispatch(filterActions.SetSize({ value: e.currentTarget.value}));
    }

    return (
        <section>
            <label htmlFor={ "sizefilter" } className="text-[14px] sm:text-[16px] lg:text-[20px]">{ t(`store.filter.size.title`) }</label>
            <input type="number" value={ init } onChange={ sizeChange } minLength={ min } maxLength={ max } max={ max } min={ min } className="mx-[10px] w-[80px] rounded-[20px] border-0 outline-none bg-secondary px-[10px] py-[5px] appearance-none focus:outline-none text-[14px] sm:text-[16px]"/>
        </section>
    )
}

export default SizeFilter