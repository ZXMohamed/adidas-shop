import { memo, useEffect} from "react";
import { Heart } from "lucide-react";
import { useLazyIsLovedQuery, useLoveMutation, useRemoveLoveMutation } from "../../../state/server/loved";
import { useTranslation } from "react-i18next";
import { needAccountMessage } from "../../../msgs/account";
import Spinner from "../spinner";


const ProductLoveButton = memo(({ id, user }) => {

    const { t } = useTranslation();

    const [isLoved, { data: loveStatus, isLoading: loadingStatus, isError: errorStatus, isSuccess: successStatus }] = useLazyIsLovedQuery();
    const [love, { isLoading: loving, isSuccess: loved, isError: cantLove }] = useLoveMutation();
    const [removeLove, { isLoading: removingLove, isError: cantRemoveLove, isSuccess: loveRemoved }] = useRemoveLoveMutation();

    useEffect(() => {
        isLoved({ id, user });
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
        (successStatus || loadingStatus) &&
        <button onClick={ toggleLove } className={ "bg-primary-opacity hover:text-loved rounded-2xl w-full h-[50px] flex items-center justify-center p-2 shadow-[5px_5px_10px_rgba(0,0,0,0.24)] animateFast cursor-pointer " + (loveStatus? "text-loved" : "text-primary-text") }>
            {
                loadingStatus || loving || removingLove ?
                    <Spinner color="loved"/>
                    :
                    <Heart size={ 25 } strokeWidth={ 3 } />
            }
        </button>
    )
});

export default ProductLoveButton;