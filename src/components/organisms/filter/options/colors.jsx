import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { filterActions } from "../../../../state/client/filter";
import filterOptions from "../../../../data/filter.json";
import { cn } from "../../../../lib/utils";
import { X } from "lucide-react";


const ColorFilter=({ colors })=> {
    
    const { t } = useTranslation();

    const dispatch = useDispatch();

    const colorSelection = (color, value) => { 
        dispatch(filterActions.SetColors({ color: color, value: value }));
    }

    return (
        <section>
            <label className="text-[14px] sm:text-[16px] lg:text-[20px]">{ t(`store.filter.color.title`) }</label>
            <section className="w-[100%] mt-[10px]">
                { filterOptions.colors.map((color, inx) => {
                    return(
                        <div
                            key={ inx }
                            style={ { backgroundColor: color } }
                            onClick={ () => { colorSelection(color, !colors[color]) } }
                            value={ color.toLowerCase() }
                            className={ cn("m-[1px] mx-[3px] w-[20px] sm:w-[30px] h-[20px] sm:h-[30px] border rounded-full cursor-pointer inline-block overflow-hidden") } >
                            {
                                !colors[color] &&
                                    <div className="bg-bg text-black dark:text-white opacity-70 w-full h-full flex justify-center items-center">
                                        <X />
                                    </div>
                            }
                        </div>
                    )
                }
                ) }
            </section>
        </section>
    )
}

export default ColorFilter