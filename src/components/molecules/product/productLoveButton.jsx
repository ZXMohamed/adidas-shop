import { memo, useEffect} from "react";
import { useDispatch } from "react-redux";
import { Heart } from "lucide-react";
import { useLazyIsLovedQuery, useLoveMutation, useRemoveLoveMutation } from "../../../state/server/loved";
import { Spinner } from "reactstrap";


const ProductLoveButton = memo(({ id, user }) => {
    
    if (!id) return <></>;

    const [isLoved, { data: loveStatus, isLoading: wait, isError: cantKnow, isSuccess: us }] = useLazyIsLovedQuery();
    const [love, { isLoading: loving, isSuccess: loved, isError: brothers }] = useLoveMutation();
    const [removeLove, { isLoading: removingLove, isError: cantForget, isSuccess: loveRemoved }] = useRemoveLoveMutation();

    // const handle = useDispatch();

    useEffect(() => {
        if (user) {
            isLoved({ id, user });
        }
    }, [id, user])
    
    const togglelove = (e) => {
        e.stopPropagation();
        if (user) {
            if (loveStatus) {
                removeLove({ id, user });
            } else {
                love({ id, user });
            }
        } else {
            // handle((dispatch) => {
            //     dispatch({
            //         type: ToggleToast,
            //         payload: {
            //             value: true,
            //             text: "You Need to Login or Signup",
            //             title: "Account"
            //         }
            //     })
            // })
        }
    }
    
    return (
        <button onClick={ togglelove } className={ "lovebox " + (loveStatus && "loved") }>
            {
                (wait || loving || removingLove) ?
                    <Spinner color="danger" size="sm">Loading...</Spinner>
                    :
                    <Heart size={ 25 } strokeWidth={ 3 } />
            }
            { (cantKnow || brothers || cantForget) && <>error</> }
        </button>
    )
});

export default ProductLoveButton;