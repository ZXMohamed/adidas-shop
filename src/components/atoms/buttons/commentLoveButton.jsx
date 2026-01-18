import { memo, useEffect, useState } from "react";
import { get, getDatabase, ref } from "firebase/database";
import { useDispatch } from "react-redux";
import { love, removelove } from "../../../features/comments/actions";
// import { ToggleToast } from "../../../state/events";



const db = getDatabase();

const CommentLove = memo(({ id, user, product, count }) => { 

    if(!id) return <></>

    const [loved, setloved] = useState(false);
    const [countvalue, setcountvalue] = useState(count);

    const handle = useDispatch();

    useEffect(() => {
        if (user) {
            const isloveref = ref(db, "/lovedcomments/" + product +"/"+ id + "/" + user);
            get(isloveref).then((snapshot) => {
                if (snapshot.exists()) {
                    setloved(true);
                } else {
                    setloved(false);
                }
            })
        } else {
            setloved(false);
        }
    }, [id, user])
    
    const togglelove = (e) => {
        e.stopPropagation();
        if (user) {
            if (loved) {
                removelove(id, user, product, () => { setloved(false); });
                setcountvalue(countvalue - 1);
            } else { 
                love(id, user, product, () => { setloved(true); });
                setcountvalue(countvalue + 1);
            }
        } else { 
            // handle((dispatch) => {
            //     dispatch({
            //     type: ToggleToast,
            //     payload: {
            //         value: true,
            //         text: "You Need to Login or Signup",
            //         title: "Account"
            //     }
            //     })
            // })
        }
    }
    return (
        <section onClick={ togglelove  }
            className={ "commentlove " + (loved && "loved") + " me-3" }
            style={ { cursor: "pointer" } }> { countvalue?countvalue:0 }</section>
    )
})

export default CommentLove