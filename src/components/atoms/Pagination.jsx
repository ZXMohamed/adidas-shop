import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { selectedPageActions } from '../../state/client/selectedPage';
import { useDispatch, useSelector } from 'react-redux';


function Pagination({ count, hasNext }) {

  if (!count) return <></>;
  
  const createPages = (num, offset) => [...Array(num).keys()].map(page => page + offset);
  const selectedPage = useSelector((state) => state.selectedPage);console.log(selectedPage.pages);
  const dispatch = useDispatch();

  const onSelectPage = (selected, newPages, goUp) => {
    dispatch(selectedPageActions.setSelectedPage({ selected: selected, pages: newPages }));
    goUp && window.scrollTo(0, 0);
  }
  
  const handleNextPages = () => {
    
    const inx = selectedPage.pages.pageInx;
    const list = selectedPage.pages.pagesList;
    const pointer = selectedPage.pages.pagesListPointer;
    const lastPageNum = list[list.length - 1];
    const limit = selectedPage.pages.limit;

    // if (!limit && !hasNext) {
    //   //*when reach end
    //   const newPages = { ...selectedPage.pages, limit: lastPageNum };
    //   onSelectPage(selectedPage.selected, newPages);

    // }
    
    if (pointer < count ) {
      //*get next page
      const newPagesList = !hasNext? list:createPages(pointer + 1, inx);
      const newPages = {
        pageInx: inx,
        pagesList: newPagesList,
        pagesListPointer: !hasNext? pointer:pointer + 1,
        limit: !hasNext && lastPageNum
      };
      const selected = newPagesList[newPagesList.length - 1];

      onSelectPage(selected, newPages, true);

    } else if (pointer == count) {
      //*get next group
      const newInx = pointer + inx;
      const newPagesList = createPages(1, newInx);
      const newPages = {
        pageInx: newInx,
        pagesList: newPagesList,
        pagesListPointer: 1,
        limit: !hasNext && lastPageNum
      };
      const selected = newPagesList[newPagesList.length - 1];

      onSelectPage(selected, newPages, true);
    }
  };

  const handlePrevPages = () => {
    const inx = selectedPage.pages.pageInx;
    const firstPageNum = selectedPage.pages.pagesList[0];
    const limit = selectedPage.pages.limit;

    if (firstPageNum != 1) {

      const newInx = inx - count;
      const newPagesList = createPages(count, newInx);
      const newPages = { pageInx: newInx, pagesList: newPagesList, pagesListPointer: count, limit :limit };

      onSelectPage(null, newPages);

    }
  };

  return (
    <section initial="hidden" whileInView="show" className='flex justify-center flex-wrap gap-4 w-full'>
      <div className={PaginationCircleClassName + " rtl:rotate-180"} onClick={handlePrevPages}><ArrowLeft/></div>
        {selectedPage.pages.pagesList.map((pageNum, inx) => {
          return <div key={ inx } className={ PaginationCircleClassName } onClick={ () => onSelectPage(pageNum, selectedPage.pages, true) }>{ pageNum }</div>
        })}
      <div className={PaginationCircleClassName + " rtl:rotate-180"} onClick={handleNextPages}><ArrowRight/></div>
    </section>
  )
}

export default Pagination

const PaginationCircleClassName = 'cursor-pointer selection:bg-transparent selection:text-auto rounded-full border-1 dark:border-light-secondary border-dark-secondary sm:w-[48px] sm:h-[48px] w-[35px] h-[35px] flex justify-center items-center font-bold hover:bg-primary hover:text-light-primary active:scale-[0.8]';