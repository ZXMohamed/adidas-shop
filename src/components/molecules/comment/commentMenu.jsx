import { memo, useState } from "react";
import { Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from "reactstrap";
import { useDispatch } from "react-redux";
import { removecomment } from "../../../features/comments/comment";
import { CommentRemove, ToggleToast } from "../../../state/events";


const CommentMenu = memo(({ id, user, product }) => { 
    
    if(!id || !user) return <></>
    

    const [Commentmenuopen, setCommentmenuopen] = useState(false);

    const handle = useDispatch();

    const toggle = () => setCommentmenuopen((prevState) => !prevState);

    const remove = () => { 
        if (user) {
            removecomment(id, user, product, () => { handle((dispatch) => { dispatch({ type: CommentRemove, payload: { commentid: id } }) }) })
        } else {
            handle((dispatch) => {
                dispatch({
                    type: ToggleToast,
                    payload: {
                        value: true,
                        text: "You Need to Login or Signup",
                        title: "Account"
                    }
                })
            })
        }
    }

    return (
        <Dropdown isOpen={ Commentmenuopen } toggle={ toggle } className="msgmenu">
            <DropdownToggle className="commentmenu"></DropdownToggle>
            <DropdownMenu>
                <DropdownItem onClick={remove}> delete</DropdownItem>
            </DropdownMenu>
        </Dropdown>
    )
})

export default CommentMenu