import { useMemo } from "react";
import { Outlet, useParams } from "react-router";
import { useGetProductByIdQuery } from "../../../state/server/product";
import { useGetNextCommentsInfiniteQuery } from "../../../state/server/comments";
import useUser from "../../../hooks/useUser";


function Product() {//! if no id wrong id back

    const urlParam = useParams();
    const details = useGetProductByIdQuery({ id: urlParam.id }); 
    const comments = useGetNextCommentsInfiniteQuery({ id: urlParam.id, count: 7 });

    const commentsList = useMemo(() => Object.assign({}, ...(comments.data?.pages || [])), [comments.data?.pages]);
    
    const { user } = useUser();
    
    return (
        <article className="mx-auto h-full xl:h-[919px] w-full flex items-center justify-center bg-no-repeat bg-[radial-gradient(farthest-side_at_100%_100%,var(--color-secondary)_0%,var(--color-muted)_80%,var(--color-secondary)_80.05%,var(--color-secondary)_100%)] dark:bg-[radial-gradient(farthest-side_at_100%_100%,var(--color-muted)_0%,var(--color-primary)_80%,var(--color-muted)_80.1%,var(--color-muted)_100%)] bg-[length:100%_180%] bg-left">
            <section className="rounded-2xl h-[70%] w-full px-2 xs:px-5 lg:px-10 xl:px-0 xl:max-w-[1344px] bg-no-repeat backdrop-blur-[20px] shadow-[3px_3px_10px_rgba(0,0,0,0.1)] flex justify-center items-center productMoveUp">
                <Outlet
                    context={{
                        details: {
                            ...details,
                            id: urlParam.id,
                            data: details.data && details.data[urlParam.id],
                        },
                        comments: {
                            ...comments,
                            list: commentsList,
                        },
                        user
                    }}
                />
            </section>
        </article>
    )
}

export default Product;