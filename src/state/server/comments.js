import { fakeBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import { getNextComments, isCommentLoved, loveComment, removeComment, removeCommentLove, sendComment } from "../../features/comments/actions";
import { reverseObject } from "../../utils/objectMethods";


const comments = createApi({
    reducerPath: "comments",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
        getNextComments: builder.infiniteQuery({
            infiniteQueryOptions: {
                initialPageParam: null,
                getNextPageParam: (lastPage, allPages, lastPageParam, allPageParams) => {
                    const lastId = lastPage ? Object.keys(lastPage).at(-1) : null
                    return lastId !== lastPageParam ? lastId : undefined;
                }
            },
            async queryFn({ queryArg: { id, count }, pageParam: position }) {
                try {
                    const res = await getNextComments(id, count, position);
                    if (res.error) {
                        throw res.error;
                    } else { 
                        if (res.exists()) {
                            return { data: reverseObject(res.val()) }
                        } else {
                            return { data: null }
                        }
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
                    if (sendObject.error) {
                        throw sendObject.error;
                    } else { 
                        if (sendObject) {
                            const { id, comment, res } = sendObject; console.log(id, comment);
                            return { data: { id, comment } }
                        } else {
                            throw "check params"
                        }
                    }
                } catch (error) {
                    return { error: error.messages }
                }
            },
            async onQueryStarted({ id, user, product }, { dispatch, queryFulfilled }) {
                try {
                    const { data } = await queryFulfilled;

                    dispatch(
                        comments.util.updateQueryData('getNextComments', { id: product, count: 7 }, (draft) => {
                            draft.pages[0] = { [data.id]: { ...data.comment, date: "now" }, ...draft.pages[0] };
                        }
                        )
                    );
                } catch (error) {
                    return { error: error.messages }

                }
            },
        }),
        isCommentLoved: builder.query({
            async queryFn({ id, user, product }) {
                try {
                    const res = await isCommentLoved(id, user, product);
                    if (res.error) {
                        throw res.error;
                    } else {
                        if (res.exists()) {
                            return { data: res.val() }
                        } else {
                            return { data: null }
                        }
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
                    if (res.error) {
                        throw res.error;
                    } else {
                        if (res)
                            return { data: { success: true } }
                        else
                            throw "check params"
                    }
                } catch (error) {
                    return { error: error.messages }
                }
            },
            invalidatesTags: (result, error, { path }) => [{ type: 'lovedComment', id: path }],
            async onQueryStarted({ id, user, product }, { dispatch, queryFulfilled }) {
                try {
                    await queryFulfilled;

                    dispatch(
                        comments.util.updateQueryData('getNextComments', { id: product, count: 7 }, (draft) => {
                            for (const page of draft.pages) {
                                if (page[id]) {
                                    page[id].loved++;
                                    break;
                                }
                            }
                        }
                        )
                    );
                } catch (error) {
                    return { error: error.messages }
                }
            },
        }),
        removeCommentLove: builder.mutation({
            async queryFn({ id, user, product }) {
                try {
                    const res = await removeCommentLove(id, user, product);
                    if (res.error) {
                        throw res.error;
                    } else {
                        if (res)
                            return { data: { success: true } }
                        else
                            throw "check params"
                    }
                } catch (error) {
                    return { error: error.messages }
                }
            },
            invalidatesTags: (result, error, { path }) => [{ type: 'lovedComment', id: path }],
            async onQueryStarted({ id, user, product }, { dispatch, queryFulfilled }) {
                try {
                    await queryFulfilled;

                    dispatch(
                        comments.util.updateQueryData('getNextComments', { id: product, count: 7 }, (draft) => {
                            for (const page of draft.pages) {
                                if (page[id]) {
                                    page[id].loved--;
                                    break;
                                }
                            }
                        }
                        )
                    );
                } catch (error) {
                    return { error: error.messages }
                }
            },
        }),
        removeComment: builder.mutation({
            async queryFn({ id, user, product }) {
                try {
                    const res = await removeComment(id, user, product);
                    if (res.error) {
                        throw res.error;
                    } else {
                        if (res)
                            return { data: { success: true } }
                        else
                            throw "check params"
                    }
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
                                for (const page of draft.pages) {
                                    if (page[id]) {
                                        delete page[id];
                                        break;
                                    }
                                }
                            }
                        )
                    );
                } catch (error) {
                    return {error: error.messages}
                }
            },
        })
    })
});

export const { useGetNextCommentsInfiniteQuery, useIsCommentLovedQuery, useLoveCommentMutation, useRemoveCommentLoveMutation, useSendCommentMutation, useRemoveCommentMutation } = comments;
export const commentsReducers = comments.reducer;
export const commentsMiddleware = comments.middleware;
export default comments;