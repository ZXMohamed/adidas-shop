import { memo, useEffect} from "react";
import { Heart } from "lucide-react";
import { useLazyIsLovedQuery, useLoveMutation, useRemoveLoveMutation } from "../../../state/server/loved";
import { useTranslation } from "react-i18next";
import { needAccountMessage } from "../../../msgs/account";
import Spinner from "../spinner";


const ProductLoveButton = memo(({ id, user }) => {
    
    if (!id) return <></>;

    const { t } = useTranslation();

    const [isLoved, { data: loveStatus, isLoading: wait, isError: cantKnow, isSuccess: us }] = useLazyIsLovedQuery();
    const [love, { isLoading: loving, isSuccess: loved, isError: brothers }] = useLoveMutation();
    const [removeLove, { isLoading: removingLove, isError: cantForget, isSuccess: loveRemoved }] = useRemoveLoveMutation();

    useEffect(() => {
        // if (user) {
            isLoved({ id, user });
        // }
    }, [id, user])
    
    const toggleLove = (e) => {
        e.stopPropagation();
        if (user) {
            if (loveStatus) {
                removeLove({ id, user });
            } else {
                love({ id, user });
            }
        } else {
            needAccountMessage(t);
        }
    }
    
    return (
        <button onClick={ toggleLove } className={ "bg-primary-opacity hover:text-loved rounded-2xl w-full h-[50px] flex items-center justify-center p-2 shadow-[5px_5px_10px_rgba(0,0,0,0.24)] animateFast cursor-pointer " + (loveStatus? "text-loved" : "text-primary-text") }>
            {
                wait || loving || removingLove ?
                    <Spinner color="loved"/>
                    :
                    <Heart size={ 25 } strokeWidth={ 3 } />
            }
            { (cantKnow || brothers || cantForget) && <>error</> }
        </button>
    )
});

export default ProductLoveButton;