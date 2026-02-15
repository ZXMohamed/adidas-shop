import { memo, useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { useLazyIsCommentLovedQuery, useLoveCommentMutation, useRemoveCommentLoveMutation } from "../../../state/server/comments";
import { needAccountMessage } from "../../../msgs/account";
// import { Spinner } from "reactstrap";
import { useTranslation } from "react-i18next";
import Spinner from "../spinner";
import { normalize } from "../../../utils/normalizeNumbers";



const CommentLoveButton = memo(({ id, user, product, count: loveCount }) => { 

    if(!id) return <></>

    const { t } = useTranslation();
    
    const [isLoved, { data: loveStatus, isLoading: wait, isError: cantKnow, isSuccess: us }] = useLazyIsCommentLovedQuery();
    const [love, { isLoading: loving, isSuccess: loved, isError: brothers }] = useLoveCommentMutation();
    const [removeLove, { isLoading: removingLove, isError: cantForget, isSuccess: loveRemoved }] = useRemoveCommentLoveMutation();

    const [count, setCount] = useState(loveCount);//!

    useEffect(() => {
        // if (user) {
            isLoved({ id, user, product });
        // }
    }, [id, user, product]);

    // useEffect(() => {
    //     if (brothers) {
    //         setCount(count - 1);
    //     } else if (cantForget) {
    //         setCount(count + 1);
    //     }
    // }, [brothers, cantForget]);

    const toggleLove = (e) => {
        e.stopPropagation();
        if (user) {
            if (loveStatus) {
                // setCount(count - 1);
                removeLove({ id, user, product });
            } else {
                // setCount(count + 1);
                love({ id, user, product });
            }
        } else {
            needAccountMessage(t);
        }
    }
    
    return (
        <section onClick={ toggleLove } className={ "hover:text-loved " + (loveStatus && "text-loved") } style={ { cursor: "pointer" } }>
            {
                wait || loving || removingLove ?
                    <Spinner color="loved"/>
                    :
                    <>
                        <Heart size={ 25 } strokeWidth={ 1 } /> <span className="text-[14px]">{ normalize(count) }</span>
                    </>
            }
            { (cantKnow || brothers || cantForget) && <>error</> }
        </section>
    )
})

export default CommentLoveButton