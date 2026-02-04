import { fakeBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import { getNextComments, isCommentLoved, loveComment, removeComment, removeCommentLove, sendComment } from "../../features/comments/actions";

const comments = createApi({
    reducerPath: "comments",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
        getNextComments: builder.infiniteQuery({
            infiniteQueryOptions: {
                initialPageParam: null,
                getNextPageParam: (lastPage, allPages, lastPageParam, allPageParams) => {
                    const lastId = lastPage ? Object.keys(lastPage).at(0) : null
                    return lastId !== lastPageParam ? lastId : undefined;
                }
            },
            async queryFn({ queryArg: { id, count }, pageParam: position }) {
                try {
                    const res = await getNextComments(id, count, position);
                    if (res.exists()) {console.log("ss");
                        return { data: res.val() }
                    } else {console.log("aa");
                        return { data: null }
                    }
                } catch (error) {
                    return { error: error.messages }
                }
            }
        }),
        sendComment: builder.mutation({
            async queryFn({ user, product, text }) {
                try {
                    const sendObject = await sendComment(user, product, text); 
                    if (sendObject) {
                        const { id, comment, res } = sendObject; console.log(id, comment);
                        return { data: { id, comment } }
                    } else {
                        throw "check params"
                    }
                } catch (error) {
                    return { error: error.messages }
                }
            }
        }),
        isCommentLoved: builder.query({
            async queryFn({ id, user, product }) {
                try {
                    const res = await isCommentLoved(id, user, product);
                    if (res.exists()) {
                        return { data: res.val() }
                    } else {
                        return { data: null }
                    }
                } catch (error) {
                    return { error: error.messages }
                }
            },
            providesTags: (result, error, path) => [{ type: 'lovedComment', id: path }],
        }),
        loveComment: builder.mutation({
            async queryFn({ id, user, product }) {
                try {
                    const res = await loveComment(id, user, product);
                    if (res)
                        return { data: { success: true } }
                    else
                        throw "check params"
                } catch (error) {
                    return { error: error.messages }
                }
            },
            invalidatesTags: (result, error, { path }) => [{ type: 'lovedComment', id: path }],
        }),
        removeCommentLove: builder.mutation({
            async queryFn({ id, user, product }) {
                try {
                    const res = await removeCommentLove(id, user, product);
                    if(res)
                        return { data: { success: true } }
                    else
                        throw "check params"
                } catch (error) {
                    return { error: error.messages }
                }
            },
            invalidatesTags: (result, error, { path }) => [{ type: 'lovedComment', id: path }],
        }),
        removeComment: builder.mutation({
            async queryFn({ id, user, product }) {
                try {
                    const res = await removeComment(id, user, product);
                    if(res)
                        return { data: { success: true } }
                    else
                        throw "check params"
                } catch (error) {
                    return { error: error.messages }
                }
            },
            async onQueryStarted({ id, user, product },{ dispatch, queryFulfilled }) {
                try {
                    await queryFulfilled;
                    //*remove deleted comment from comments cash
                    dispatch(
                        comments.util.updateQueryData('getNextComments', { id: product, count: 7 }, (draft) => {
                            console.log(product, draft.pageParams);
                            for (const page of draft.pages) {
                                if (page[id]) {
                                    delete page[id];
                                }
                            }
                        }
                        )
                    );
                } catch(e) {console.log(e);
                    // deletion failed → do nothing
                    // optimistic updates would rollback here if you had them
                }
            },
        })
    })
});

export const { useGetNextCommentsInfiniteQuery, useLazyIsCommentLovedQuery, useLoveCommentMutation, useRemoveCommentLoveMutation, useSendCommentMutation, useRemoveCommentMutation } = comments;
export const commentsReducers = comments.reducer;
export const commentsMiddleware = comments.middleware;
export default comments;