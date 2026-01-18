import { Star, StarHalf } from "lucide-react";
import { useEffect, useState } from "react";


const Rate = ({ rate }) => {

    if (!rate) return <></>;

    const [stars, setStars] = useState(null);

    useEffect(() => {        
        if (rate <= 0) {
            setStars(null);
        }
        else if (rate < 1) {
            setStars(<StarHalf size={ 16 } strokeWidth={ 3 } />);
        } else {
            const starsArr = [];
            for (let i = 0; i < parseInt(rate); i++){
                starsArr.push(<Star key={i} size={ 16 } strokeWidth={ 3 } />);
            }
            if (rate % 1 != 0)
                starsArr.push(<StarHalf key={0.5} size={ 16 } strokeWidth={ 3 } />);
                
            setStars(starsArr);
        }
    },[rate])

    return (
        stars && <h5>{stars}</h5>
    )
};
export default Rate;