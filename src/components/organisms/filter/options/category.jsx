import { useDispatch } from "react-redux";
import { filterActions } from "../../../../state/client/filter";
import { useTranslation } from "react-i18next";

const CategoryFilter = ({ choice }) => {

    const { t } = useTranslation();

    const dispatch = useDispatch();

    const menSelect=() => {
        dispatch(filterActions.SetCategory({ ...choice, men: !choice.men }));
    }

    const womenSelect = () => {
       dispatch(filterActions.SetCategory({ ...choice, women: !choice.women }));
    }

    return (
        <section>
            <input id="categoryFilterMen" type="checkbox" checked={ choice.men } onChange={ menSelect } className="box-content w-[20px] h-[20px] accent-[var(--midlight)]"/>
            <label htmlFor="categoryFilterMen" className="mx-[20px] text-[14px] sm:text-[16px] lg:text-[20px]">{ t(`store.filter.gender.men`) }</label>
            <br /><br />
            <input id="categoryFilterWomen" type="checkbox" checked={ choice.women } onChange={ womenSelect } className="box-content w-[20px] h-[20px] accent-[var(--midlight)]"/>
            <label htmlFor="categoryFilterWomen" className="mx-[20px] text-[14px] sm:text-[16px] lg:text-[20px]">{ t(`store.filter.gender.women`) }</label>
        </section>
    )
}

export default CategoryFilter