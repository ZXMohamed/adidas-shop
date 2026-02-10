import { useEffect, useRef, useState } from "react";
import { Link, useOutletContext } from "react-router";
import Comment from "../molecules/comment/comment";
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
// import { Spinner } from "reactstrap";


function ProductComments() {

    const [userComments, setUserComments] = useState([]);

    const commentsPool = useRef();

    const { product: { product }, comments: { fetchNextPage, hasNextPage, isError, isFetching, isSuccess, list } } = useOutletContext(); console.log(hasNextPage);

    const fetchOnScrollDown = (e) => {
        const reachDown = (e.target.scrollHeight - e.target.clientHeight - e.target.scrollTop) < 5;
        
        if (reachDown && hasNextPage) {
            fetchNextPage()
        }
    }

    const onCommentSuccess = ({ id, comment }) => {
        commentsPool.current.scrollTo(0, 0);
        const commentsArr = [...userComments];
        commentsArr.push(<Comment key={ id } id={ id } data={ comment } product={ comment.pid } />);
        setUserComments(commentsArr);
    }

    return (
        <section className="relative w-full h-[650px] xl:h-full text-primary-text flex flex-col justify-start">
            <section className="flex justify-rounded items-center px-4 py-4">
                <Link to="../details" className="outline-none border-none overflow-hidden rounded-[24px] w-[45px] xs:w-[55px] sm:w-[60px] py-[15px] sm:w-[60px] sm:py-[15px]  px-[12.453px] flex items-center justify-center text-primary-text bg-muted dark:bg-transparent dark:shadow-[5px_5px_20px_#292e3600,_inset_1px_1px_10px_#99afcc55] cursor-pointer " >
                    <ChevronLeft className="size-[18px] xs:size-[24px] sm:size-[28px] rtl:rotate-[180deg]" strokeWidth={2} />
                </Link>
            </section>
            <section>
                {isFetching && <Loading />}
                {(isSuccess && Object.keys(list).length === 0) && (<span>No one commented here yet !</span>)}
                {isError && <>error</>}
            </section>
            <section ref={commentsPool} onScroll={fetchOnScrollDown} className=" w-full h-[460px] text-primary-text flex flex-col items-center justify-start overflow-y-scroll overflow-x-hidden sm:px-[20px] " >
                {userComments}
                {isSuccess && Object.keys(list).map((id) => ( <Comment key={id} id={id} data={list[id]} product={product.id} />))}
                <section>
                    {(!isFetching && !hasNextPage) && <div>No more comments !</div>}
                </section>
            </section>
            <section className="flex justify-center items-center w-full absolute bottom-2">
                <SendComment onCommentSuccess={onCommentSuccess} />
            </section>
        </section>
    )
}

export default ProductComments;



function SendComment({ onCommentSuccess = () => { } }) {

    const { t, i18n } = useTranslation();

    const [send, { isSuccess, isError, isLoading, data }] = useSendCommentMutation();

    const { product: { product }, user } = useOutletContext();

    const { register, handleSubmit, formState: { errors, isSubmitting, isDirty }, reset, trigger } = useForm({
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
        if (isSuccess) {
            reset();
            onCommentSuccess({ ...data });
        }
        else if (isError) {
            commentFailedMessage(t);
        }
    }, [isSuccess, isError]);

    const onSubmit = (data) => {
        if(user.id){
            send({ user: user.id, product: product.id, text: data.comment });
        } else {
            needAccountMessage(t);
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col w-[100%] md:w-[80%]">
            <span>{ errors?.comment?.message }</span>
            <div className="flex items-end gap-5">
                <TextArea placeholder={ t(`product.comments.form.inputs.comment`) } className="" { ...register('comment') } disabled={ isSubmitting } />
                <button type="submit" disabled={ isLoading || isSubmitting } className="mb-4 cursor-pointer">
                    {
                        isLoading || isSubmitting ?
                            <Spinner color="secondary"/>
                            :
                            <Send size={ 32 } strokeWidth={ 1 } className="rtl:rotate-[270deg]"/>
                    }
                </button>
            </div>
        </form>
    )
}