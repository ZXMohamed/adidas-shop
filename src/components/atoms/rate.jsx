import { Star, StarHalf } from "lucide-react";
import { useEffect, useState } from "react";


const Rate = ({ rate }) => {

    const [stars, setStars] = useState(null);

    useEffect(() => {        
        if (rate <= 0) {
            setStars(null);
        }
        else if (rate < 1) {
            setStars(<StarHalf key={0.5} size={ 16 } strokeWidth={ 3 }  className="rtl:rotate-[-210deg]"/>);
        } else {
            const starsArr = [];
            for (let i = 0; i < parseInt(rate); i++){
                starsArr.push(<Star key={i} size={ 16 } strokeWidth={ 3 } />);
            }
            if (rate % 1 != 0)
                starsArr.push(<StarHalf key={0.5} size={ 16 } strokeWidth={ 3 } className="rtl:rotate-[-210deg]" />);
                
            setStars(starsArr);
        }
    },[rate])

    return (
        stars && <h5 className="flex gap-1 text-rate">{stars}</h5>
    )
};
export default Rate;