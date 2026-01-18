import { memo, useEffect} from "react";
import { Heart } from "lucide-react";
import { useLazyIsLovedQuery, useLoveMutation, useRemoveLoveMutation } from "../../../state/server/loved";
import { Spinner } from "reactstrap";
import { useTranslation } from "react-i18next";
import { needAccountMessage } from "../../../msgs/account";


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
        <button onClick={ toggleLove } className={ "lovebox " + (loveStatus && "loved") }>
            {
                wait || loving || removingLove ?
                    <Spinner color="danger" size="sm">Loading...</Spinner>
                    :
                    <Heart size={ 25 } strokeWidth={ 3 } />
            }
            { (cantKnow || brothers || cantForget) && <>error</> }
        </button>
    )
});

export default ProductLoveButton;