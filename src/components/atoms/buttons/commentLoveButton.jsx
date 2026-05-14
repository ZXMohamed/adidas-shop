import { memo } from "react";
import { AlertCircle, Heart } from "lucide-react";
import { useIsCommentLovedQuery, useLoveCommentMutation, useRemoveCommentLoveMutation } from "../../../state/server/comments";
import { needAccountMessage } from "../../../msgs/account";
import { useTranslation } from "react-i18next";
import Spinner from "../spinner";
import { normalize } from "../../../utils/normalizeNumbers";
import { cn } from "../../../lib/utils";



const CommentLoveButton = memo(({ id, user, product, count }) => {

    if (!id) return <></>

    const { t } = useTranslation();
    
    const { data: loveStatus, isLoading: loveStateLoading, isError: loveStateError, isSuccess: loveStateSuccess } = useIsCommentLovedQuery({ id, user, product });
    const [love, { isLoading: loveLoading, isSuccess: loveSuccess, isError: loveError }] = useLoveCommentMutation();
    const [removeLove, { isLoading: removingLoveLoading, isError: removeLoveError, isSuccess: loveRemovedSuccess }] = useRemoveCommentLoveMutation();


    const toggleLove = (e) => {
        e.stopPropagation();
        if (user) {
            if (loveStatus) {
                removeLove({ id, user, product });
            } else {
                love({ id, user, product });
            }
        } else {
            needAccountMessage(t);
        }
    }
    
    return (
        <section onClick={ toggleLove } className={ cn("hover:text-loved cursor-pointer flex flex-col items-center w-[40px] md:w-[50px] overflow-hidden", (loveStatus? "text-loved" : "text-primary-text")) }>
            { (loveStateLoading || loveLoading || removingLoveLoading) && <Spinner color="loved" /> }
            {
                ((loveStateSuccess || loveSuccess || loveRemovedSuccess) &&
                (!loveStateLoading && !loveLoading && !removingLoveLoading)) &&
                <><Heart className="size-[18px] md:size-[25px]" strokeWidth={ 1 } /> <span className="text-[12px] md:text-[14px]">{ normalize(count) }</span></>
            }
            { (loveStateError || loveError || removeLoveError) && <AlertCircle /> }
        </section>
    )
});

export default CommentLoveButton