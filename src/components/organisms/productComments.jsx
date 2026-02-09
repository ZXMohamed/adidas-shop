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
// import { Spinner } from "reactstrap";


function ProductComments() {

    const [userComments, setUserComments] = useState([]);

    const commentsPool = useRef();

    const { product: { product }, comments: { fetchNextPage, hasNextPage, isError, isLoading, isSuccess, list } } = useOutletContext(); console.log(hasNextPage);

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
        <>
            <section style={ { display: "flex", justifyContent: "space-between", alignItems: "center" } }>
                <Link to={ "../details" } className="sidebutton commbackbtn"><ChevronLeft size={28} strokeWidth={2}/></Link>
            </section>
            <section>
                { isLoading && <Loading /> }
                { (isSuccess && Object.keys(list).length == 0) && <span >No one commented here yet !</span> }
                { isError && <>error</>}
            </section>
            <section ref={ commentsPool } id="commpool" className="commentslist msgpool" onScroll={fetchOnScrollDown}>
                { userComments }
                { isSuccess && Object.keys(list).map((id)=><Comment key={ id } id={ id } data={ list[id] } product={ product.id } />)}
            </section>
            <section>
                { !hasNextPage && <span >No more comments !</span> }
            </section>
            <section className="commentcontrols">
                <SendComment onCommentSuccess={ onCommentSuccess } />
            </section>
        </>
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
        <form onSubmit={handleSubmit(onSubmit)}>
            <span>{ errors?.comment?.message }</span>
            <textarea id="comminput" placeholder={t(`product.comments.form.inputs.comment`)} className="form-control ps-4" { ...register('comment') } disabled={ isSubmitting } />
            <button type="submit" className="btn" disabled={isLoading || isSubmitting}>
                {
                    isLoading || isSubmitting ?
                        <Spinner color="secondary"/>
                        :
                        <Send size={ 32 } strokeWidth={ 1 } />
                }
            </button>
        </form>
    )
}