import { useCallback, useEffect, useRef } from "react";
import { Link, useOutletContext } from "react-router";
import Comment from "../molecules/comment";
import Loading from "../atoms/loading";
import { ChevronLeft, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { commentSchema } from "../../forms/schema/comment";
import { zodResolver } from "@hookform/resolvers/zod";
import { needAccountMessage } from "../../msgs/account";
import { commentFailedMessage } from "../../msgs/comment";
import { useSendCommentMutation } from "../../state/server/comments";
import { useTranslation } from "react-i18next";
import Spinner from "../atoms/spinner";
import TextArea from "../atoms/inputs/textArea";
import Label from "../atoms/label";


function ProductComments() {

    const { t } = useTranslation();

    const commentsPool = useRef();

    const { details, comments: { fetchNextPage, hasNextPage, isError: commentsError, isFetching: commentsFetching, error : commentsErrorMessage, isSuccess : commentsSuccess, list : commentsList } } = useOutletContext();

    const fetchOnScrollDown = (e) => {
        const reachDown = (e.target.scrollHeight - e.target.clientHeight - e.target.scrollTop) < 5;
        
        if (reachDown && hasNextPage) {
            fetchNextPage()
        }
    }

    const onCommentSent = useCallback(() => { 
        commentsPool.current.scrollTo({ top: 0, behavior: 'smooth' });
    },[]);

    return (
        <section className="relative w-full h-[650px] xl:h-full text-primary-text flex flex-col justify-start">
            <section className="flex justify-rounded items-center py-2 md:px-4 md:py-4">
                <Link to="../details" className="roundedSquareButton" >
                    <ChevronLeft className="size-[18px] xs:size-[24px] sm:size-[28px] rtl:rotate-[180deg]" strokeWidth={2} />
                </Link>
            </section>
            <section className="w-full flex justify-center">
                { (commentsSuccess && Object.keys(commentsList).length === 0) && (<div>{ t(`product.comments.empty`) }</div>)}
                { commentsError && <Label title={ t(`label.error`) } message={ commentsErrorMessage } className="bg-error" />}
            </section>
            <section ref={commentsPool} onScroll={fetchOnScrollDown} className=" w-full h-[470px] md:h-[450px] text-primary-text flex flex-col items-center justify-start overflow-y-scroll overflow-x-hidden sm:px-[20px] " >
                {commentsSuccess && Object.keys(commentsList).map((id) => ( <Comment key={id} id={id} data={commentsList[id]} product={details.id} />))}
            </section>
            <section className="w-full flex justify-center">
                {commentsFetching && <Loading className="flex flex-wrap"/>}
                {(!commentsFetching && !hasNextPage) && <div className="mt-2">{ t(`product.comments.scrollEnd`) }</div>}
                {(!commentsFetching && hasNextPage) && <div className="mt-2">{ t(`product.comments.hasMore`) }</div>}
            </section>
            <section className="flex justify-center items-center w-full absolute bottom-2">
                <SendComment onCommentSent={onCommentSent} />
            </section>
        </section>
    )
}

export default ProductComments;



function SendComment({ onCommentSent }) {

    const { t, i18n } = useTranslation();

    const [send, { isSuccess : commentsSendSuccess, isError : commentsSendError, isLoading : commentsSendLoading }] = useSendCommentMutation();

    const { details, user } = useOutletContext();

    const { register, handleSubmit, formState: { errors, isSubmitting, isDirty }, trigger,resetField } = useForm({
        resolver: zodResolver(commentSchema(t)),
        mode: 'onChange',
        defaultValues: {
            comment:''
        }
    });

    useEffect(() => {
        isDirty && trigger('comment');
    }, [i18n.language]);

    useEffect(() => {
        if (commentsSendSuccess) {
            onCommentSent();
            resetField("comment")
        }
        else if (commentsSendError) {
            commentFailedMessage(t);
        }
    }, [commentsSendSuccess, commentsSendError]);

    const onSubmit = (data) => {
        if(user.id){
            send({ user: user.id, product: details.id, text: data.comment });
        } else {
            needAccountMessage(t);
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col w-[100%] md:w-[80%]">
            <span className="text-error">{ errors?.comment?.message }</span>
            <div className="flex items-end gap-5">
                <TextArea placeholder={ t(`product.comments.form.inputs.comment`) } rows="1" { ...register('comment') } disabled={ isSubmitting } />
                {
                    commentsSendLoading &&
                    <Spinner color="secondary"/>
                }
                {
                    !(commentsSendLoading || commentsSendError) &&  
                    <button type="submit" disabled={ commentsSendLoading || isSubmitting } className="mb-2 cursor-pointer">
                        <Send size={ 32 } strokeWidth={ 1 } className="rtl:rotate-[270deg]"/>
                    </button>
                }
                { 
                    commentsSendError &&
                    <AlertCircle className="text-primary-text"/>
                }
            </div>
        </form>
    )
}