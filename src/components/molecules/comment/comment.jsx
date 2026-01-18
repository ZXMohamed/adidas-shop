import { getDownloadURL, listAll, ref as storageref } from "firebase/storage";
import { memo, useEffect, useState } from "react";
import { storage } from "../../../config/storageconfig";
import { get, getDatabase, ref } from "firebase/database";
import { useSelector } from "react-redux";
import CommentLove from "../../atoms/buttons/commentLoveButton";


const db = getDatabase();

function Comment({ id, data, product }) {
    
    const [sender, setsender] = useState(null);

    const user = useSelector(state => state.user);

    useEffect(() => {
        if (data["uid"]) {
            const getsenderdata = async () => {
                const photoref = storageref(storage, "/customerphoto/" + data["uid"] + "/photo/");
                const photo = await listAll(photoref);
                const senderdata = [];
                for (const item of photo.items) {
                    senderdata.push(getDownloadURL(item));
                }
                const nameref = ref(db, "/users/" + data["uid"]);
                const name = await get(nameref);
                senderdata.push(name)
                Promise.all(senderdata).then((data) => {
                    if (data.length == 2 && data[1]?.val()) {
                        setsender({ photo: data[0], name: data[1].val().name });
                    } else { 
                        setsender(null);
                    }
                })
            }
            getsenderdata();
        } else {
            setsender(null);
        }
    }, [id])

    return (<>{sender && <article className="media mb-2" >
            <img className="me-3" alt="..." src={ sender.photo } style={ { width: "52.875px" } } />
            <section className="media-body">
                <h6>{ sender.name }</h6>
                <p style={ { width: "97%", fontSize: "14px" } }>
                    { data["text"] }
                </p>
                <section className="commentbuttons">
                    <CommentLove id={ id } user={ user.id } product={ product } count={ data["loved"] } />
                   
                    { user.id == data["uid"] && user.id != null && data["uid"] != null && <CommentMenu id={ id } user={ user.id } product={ product } /> }
                </section>
               
            </section>
        </article>}</>)
    
}


export default memo(Comment);