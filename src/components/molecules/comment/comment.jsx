import { memo, useEffect } from "react";
import CommentLoveButton from "../../atoms/buttons/commentLoveButton";
import CommentMenu from "./commentMenu";
import { useGetUserByIdQuery } from "../../../state/server/user";
import { useOutletContext } from "react-router";



function Comment({ id, data, product }) {

    const { isSuccess: userDataSuccess, isError: userDataError, isLoading: userDataLoading, data: commentOwner } = useGetUserByIdQuery({ id: data.uid });

    const { user } = useOutletContext();

    useEffect(() => {
        // if (data["uid"]) {
        //     const getsenderdata = async () => {//$use cloudniry
        //         const photoref = storageref(storage, "/customerphoto/" + data["uid"] + "/photo/");
        //         const photo = await listAll(photoref);
        //         const senderdata = [];
        //         for (const item of photo.items) {
        //             senderdata.push(getDownloadURL(item));
        //         }
        //         const nameref = ref(db, "/users/" + data["uid"]);
        //         const name = await get(nameref);
        //         senderdata.push(name)
        //         Promise.all(senderdata).then((data) => {
        //             if (data.length == 2 && data[1]?.val()) {
        //                 setSender({ photo: data[0], name: data[1].val().name });
        //             } else { 
        //                 setSender(null);
        //             }
        //         })
        //     }
        //     getsenderdata();
        // } else {
        //     setSender(null);
        // }
    }, [id])

    return (
        (userDataSuccess && commentOwner) &&
            <article className="media mb-2" >
                <img className="me-3" alt="..." src={ commentOwner.photo } style={ { width: "52.875px" } } />
                <section className="media-body">
                    <h6>{ commentOwner.name }</h6>
                    <p style={ { width: "97%", fontSize: "14px" } }>
                        { data["text"] }
                    </p>
                    <section className="commentbuttons">
                        <CommentLoveButton id={ id } user={ user.id } product={ product } count={ data["loved"] } />
                        <CommentMenu id={ id } user={ user.id } product={ product } comment={data} />
                    </section>
                </section>
            </article>
    )
    
}


export default memo(Comment);