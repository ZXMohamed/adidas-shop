import { memo, useState } from "react";
// import { Dropdown, DropdownItem, DropdownMenu, DropdownToggle, Spinner } from "reactstrap";
import { CircleOff, Delete, EllipsisVertical, Trash2 } from "lucide-react";
import { needAccountMessage } from "../../../msgs/account";
import { useTranslation } from "react-i18next";
import { useRemoveCommentMutation } from "../../../state/server/comments";


const CommentMenu = memo(({ id, user, product, comment }) => { 
    
    if (!id || !user) return <></>;

    const [commentMenuOpen, setCommentMenuOpen] = useState(false);

    return (
        <Dropdown isOpen={ commentMenuOpen } toggle={ () => setCommentMenuOpen(!commentMenuOpen) } className="msgmenu">
            <DropdownToggle color="white" className="commentmenu"><EllipsisVertical size={25} strokeWidth={2}/></DropdownToggle>
            <DropdownMenu>
                { comment.uid == user && <MenuDeleteItem id={ id } user={ user } product={ product } comment={ comment } /> }
                <MenuReportItem id={ id } user={ user } product={ product } comment={ comment } />
            </DropdownMenu>
        </Dropdown>
    )
})

export default CommentMenu


const MenuDeleteItem = ({id, user, product, comment}) => {
    
    const { t } = useTranslation();

    const [removeComment, { isSuccess, isLoading, isError }] = useRemoveCommentMutation();

    const remove = () => { 
        if (user) {
            removeComment({id, user, product});
        } else {
            needAccountMessage(t)
        }
    }

    return (<></>
        // <DropdownItem onClick={ remove }>
        //     {
        //         isLoading?
        //             <Spinner color="secondary" size="sm">Loading...</Spinner>
        //             :
        //             <><Trash2 size={ 20 } strokeWidth={ 2 } /> {t(`product.comments.comment.menu.items.delete`)}</>
        //     }
        //     {isError && <>error</>}
        // </DropdownItem>
    )
}

const MenuReportItem = ({id, user, product, comment}) => {
    
    const { t } = useTranslation();

    return (
        <DropdownItem><CircleOff size={20} strokeWidth={2} /> {t(`product.comments.comment.menu.items.report`)}</DropdownItem>
    )
}