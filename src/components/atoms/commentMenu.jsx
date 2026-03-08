import { memo } from "react";
import { AlertCircle, CircleOff, EllipsisVertical, Trash2 } from "lucide-react";
import { needAccountMessage } from "../../msgs/account";
import { useTranslation } from "react-i18next";
import { useRemoveCommentMutation } from "../../state/server/comments";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import Spinner from "./spinner";


const CommentMenu = memo(({ id, user, product, comment }) => {
    
    if (!id || !user) return <></>;

    return (
        <Popover className="relative">
            <PopoverButton className="cursor-pointer"><EllipsisVertical size={ 25 } strokeWidth={ 2 } /></PopoverButton>
            <PopoverPanel anchor="bottom" className="flex flex-col bg-secondary p-1 rounded-lg w-[150px] shadow-2xl">
                { comment.uid == user && <MenuDeleteItem id={ id } user={ user } product={ product } comment={ comment } /> }
                <MenuReportItem id={ id } user={ user } product={ product } comment={ comment } />
            </PopoverPanel>
        </Popover>
    )
})

export default CommentMenu


const MenuDeleteItem = ({id, user, product, comment}) => {
    
    const { t } = useTranslation();

    const [removeComment, { isSuccess, isLoading: deleteLoading, isError: deleteError }] = useRemoveCommentMutation();

    const remove = () => { 
        if (user) {
            removeComment({id, user, product});
        } else {
            needAccountMessage(t)
        }
    }

    return (
        <>
            { 
                deleteLoading &&
                <div className="commentMenuItem">
                    <><Spinner color="primary-text" /> { t(`product.comments.comment.menu.items.delete`) }</> 
                </div>
            }
            { 
                !(deleteError || deleteLoading) &&
                <button className="commentMenuItem" onClick={ remove }>
                    <><Trash2 className="size-[15px] md:size-[20px]" strokeWidth={ 2 } /> {t(`product.comments.comment.menu.items.delete`)}</>
                </button>
            }
            { 
                deleteError &&
                <div className="commentMenuItem">
                    <><AlertCircle className="text-primary-text size-[15px] md:size-[20px]"/> { t(`product.comments.comment.menu.items.delete`) }</> 
                </div>
            }
        </>
    )
}

const MenuReportItem = ({id, user, product, comment}) => {
    
    const { t } = useTranslation();

    return (
        <button className="commentMenuItem">
            <CircleOff className="size-[15px] md:size-[20px]" strokeWidth={ 2 } /> { t(`product.comments.comment.menu.items.report`) }
        </button>
    )
}