import { memo, useEffect, useState } from "react";
// import { Dropdown, DropdownItem, DropdownMenu, DropdownToggle, Spinner } from "reactstrap";
import { CircleOff, Delete, EllipsisVertical, Trash2 } from "lucide-react";
import { needAccountMessage } from "../../msgs/account";
import { useTranslation } from "react-i18next";
import { useRemoveCommentMutation } from "../../state/server/comments";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import Spinner from "./spinner";


const CommentMenu = memo(({ id, user, product, comment, hideComment }) => {
    
    if (!id || !user) return <></>;

    return (
        <Popover className="relative">
            <PopoverButton className="cursor-pointer"><EllipsisVertical size={ 25 } strokeWidth={ 2 } /></PopoverButton>
            <PopoverPanel anchor="bottom" className="flex flex-col bg-secondary p-3 rounded-2xl w-[150px] shadow-2xl">
                { comment.uid == user && <MenuDeleteItem id={ id } user={ user } product={ product } comment={ comment } hideComment={hideComment} /> }
                <MenuReportItem id={ id } user={ user } product={ product } comment={ comment } />
            </PopoverPanel>
        </Popover>
    )
})

export default CommentMenu


const MenuDeleteItem = ({id, user, product, comment, hideComment}) => {
    
    const { t } = useTranslation();

    const [removeComment, { isSuccess, isLoading, isError }] = useRemoveCommentMutation();

    const remove = () => { 
        if (user) {
            removeComment({id, user, product});
        } else {
            needAccountMessage(t)
        }
    }

    useEffect(() => {
        if (isSuccess) {
            hideComment(true);
        }
    },[isSuccess])

    return (
        <button className="flex gap-2 hover:bg-muted dark:hover:bg-accent p-2 rounded-xl cursor-pointer text-primary-text" onClick={ remove }>
            {
                isLoading?
                    <><Spinner color="primary-text"/> {t(`product.comments.comment.menu.items.delete`)}</>
                    :
                    <><Trash2 size={ 20 } strokeWidth={ 2 } /> {t(`product.comments.comment.menu.items.delete`)}</>
            }
        </button>
    )
}

const MenuReportItem = ({id, user, product, comment}) => {
    
    const { t } = useTranslation();

    return (
        <button className="flex gap-2 hover:bg-muted dark:hover:bg-accent p-2 rounded-xl cursor-pointer text-primary-text"><CircleOff size={20} strokeWidth={2} /> {t(`product.comments.comment.menu.items.report`)}</button>
    )
}