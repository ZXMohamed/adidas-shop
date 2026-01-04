import { createSlice } from "@reduxjs/toolkit";



const comments = createSlice({
    name: "comments",
    initialState: {
        items: {},
        firstPos: "",
        lastPos: "",
        nextPos: "",
        prevPos: "",
        pos: "",
        quantity: 7
    },
    reducers: {
        CommentsNext: (state, action) => {
            state.items = { ...Object.assign(action.payload.items, state.items) };
            state.pos = state.nextPos;
            state.prevPos = state.nextPos;
            state.nextPos = Object.keys(action.payload.items).at(0);
        },
        CommentRemove: (state, action) => {
            delete state.items[action.payload.commentid];
            state.items = { ...state.items };
        },
        SendComment: (state, action) => {
            state.items = { ...Object.assign(state.items, action.payload.items) };
        },
        SetupComments: (state, action) => {
            state.items = {};
            state.lastPos = action.payload.payload.lastPos;
            state.firstPos = action.payload.payload.firstPos;
            state.pos = state.lastPos;
            state.prevPos = state.lastPos;
            state.nextPos = state.lastPos;
        },
        EmptyComments: () => ({
            items: {},
            firstPos: "",
            lastPos: "",
            nextPos: "",
            prevPos: "",
            pos: "",
            quantity: 7
        })
    }
});

export const commentsReducers = comments.reducer;
export const commentsActions = comments.actions;
export default comments;