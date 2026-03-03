import React, { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { storePaginationActions } from '../state/client/pagination';

function usePagination(onGetNextPage = () => { }) {

    const storePagination = useSelector((state) => state.storePagination);
    const dispatch = useDispatch();

    const getNextPage = useCallback(() => {
        onGetNextPage();
        window.scrollTo(0, 0);
    }, [onGetNextPage]);
    
    const onIndexing = useCallback((pagesPos) => {
        dispatch(storePaginationActions.setStorePagination({ selected: storePagination.selected, pos: pagesPos }));
    }, [dispatch, storePagination]);

    const onSelectPage = useCallback((newSelected) => {
        if (newSelected != storePagination.selected) {
            dispatch(storePaginationActions.setStorePagination({ selected: newSelected, pos: storePagination.pos }));
            window.scrollTo(0, 0);
        }
    }, [dispatch, storePagination]);
    
    return ({ selectedPage: storePagination.selected, indexPos: storePagination.pos, getNextPage, onIndexing, onSelectPage });
}

export default usePagination;