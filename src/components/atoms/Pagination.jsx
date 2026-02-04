import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';


function Pagination({ className, count = 1, pagesNum = 1, pos = 1, selected = 1, hasNext = false, getNextPage = () => { }, onIndexing = () => { }, onSelectPage = () => { } }) {

  const { t } = useTranslation();

  const getNextPagesList = () => {
    if (pos + count <= pagesNum)
      onIndexing(pos + count);
  }

  const getPrevPagesList = () => {
    if (pos - count > 0)
      onIndexing(pos - count);
  }

  const handleGetNextPage = () => {
    if (hasNext) {
      getNextPage();
    }
  }

  const pagesToShow = () => {
    if (pagesNum - pos >= count) {
      return count;
    } else {
      return (pagesNum - pos) + 1;
    }
  }

  return (
    <section className={'flex justify-center items-center flex-wrap gap-4 w-full ' + (className?className:"")} >
      <button className={PaginationCircleClassName + " rtl:rotate-180"} onClick={getPrevPagesList}><ArrowLeft className='max-md:size-[18px]'/></button>
        {[...Array(pagesToShow()).keys()].map((offset, inx) => {
          return <button key={ inx } className={ PaginationCircleClassName } onClick={ () => onSelectPage((pos + offset) - 1) }>{ pos + offset }</button>
        })}
      <button className={PaginationCircleClassName + " rtl:rotate-180"} onClick={getNextPagesList}><ArrowRight className='max-md:size-[18px]'/></button>
      <button className={ PaginationCircleClassNameV + " text-[14px]" } onClick={ handleGetNextPage } disabled={!hasNext}>
        {
          hasNext ?
            <>{ t(`store.pagination.buttons.next`) } <ChevronRight size={ 20 } className='rtl:rotate-180'/></>
            :
             t(`store.pagination.buttons.end`)
        }
      </button>
    </section>
  )
}

export default Pagination

const PaginationCircleClassName = 'cursor-pointer selection:bg-transparent selection:text-auto rounded-full border-1 border-muted sm:w-[48px] sm:h-[48px] w-[35px] h-[35px] flex justify-center items-center font-bold hover:bg-primary max-md:text-[14px] text-muted-text hover:text-primary-text active:scale-[0.8]';
const PaginationCircleClassNameV = 'cursor-pointer selection:bg-transparent selection:text-auto rounded-full border-1 border-muted sm:w-[70px] sm:h-[70px] w-[65px] h-[65px] flex justify-center items-center font-bold hover:bg-primary text-muted-text hover:text-primary-text active:scale-[0.8]';




// function Pagination({ count, hasNext, getNextPage }) {

//   if (!count) return <></>;
  
//   const createPages = (num, offset) => [...Array(num).keys()].map(page => page + offset);
//   const selectedPage = useSelector((state) => state.selectedPage);console.log(selectedPage.pages);
//   const dispatch = useDispatch();

//   const onSelectPage = (selected, newPages, goUp) => {
//     dispatch(selectedPageActions.setSelectedPage({ selected: selected, pages: newPages }));
//     goUp && window.scrollTo(0, 0);
//   }
  
//   const getNextPagesList = () => {
    
//     const inx = selectedPage.pages.pageInx;
//     const list = selectedPage.pages.pagesList;
//     const pointer = selectedPage.pages.pagesListPointer;
//     const lastPageNum = list[list.length - 1];
//     const limit = selectedPage.pages.limit;

//     // if (!limit && !hasNext) {
//     //   //*when reach end
//     //   const newPages = { ...selectedPage.pages, limit: lastPageNum };
//     //   onSelectPage(selectedPage.selected, newPages);

//     // }
    
//     if (pointer < count ) {
//       //*get next page
//       const newPagesList = !hasNext? list:createPages(pointer + 1, inx);
//       const newPages = {
//         pageInx: inx,
//         pagesList: newPagesList,
//         pagesListPointer: !hasNext? pointer:pointer + 1,
//         limit: !hasNext && lastPageNum
//       };
//       const selected = newPagesList[newPagesList.length - 1];

//       onSelectPage(selected, newPages, true);

//     } else if (pointer == count) {
//       //*get next group
//       const newInx = pointer + inx;
//       const newPagesList = createPages(1, newInx);
//       const newPages = {
//         pageInx: newInx,
//         pagesList: newPagesList,
//         pagesListPointer: 1,
//         limit: !hasNext && lastPageNum
//       };
//       const selected = newPagesList[newPagesList.length - 1];

//       onSelectPage(selected, newPages, true);
//     }
//   };

//   const getPrevPagesList = () => {
//     const inx = selectedPage.pages.pageInx;
//     const firstPageNum = selectedPage.pages.pagesList[0];
//     const limit = selectedPage.pages.limit;

//     if (firstPageNum != 1) {

//       const newInx = inx - count;
//       const newPagesList = createPages(count, newInx);
//       const newPages = { pageInx: newInx, pagesList: newPagesList, pagesListPointer: count, limit: limit };

//       onSelectPage(null, newPages);

//     }
//   };

//   const handleGetNextPage = () => {
//     if (hasNext) {
//       getNextPage();

//     }

//   }

//   return (
//     <section initial="hidden" whileInView="show" className='flex justify-center items-center flex-wrap gap-4 w-full'>
//       <button className={PaginationCircleClassName + " rtl:rotate-180"} onClick={getPrevPagesList}><ArrowLeft/></button>
//         {selectedPage.pages.pagesList.map((pageNum, inx) => {
//           return <button key={ inx } className={ PaginationCircleClassName } onClick={ () => onSelectPage(pageNum, selectedPage.pages, true) }>{ pageNum }</button>
//         })}
//       <button className={PaginationCircleClassName + " rtl:rotate-180"} onClick={getNextPagesList}><ArrowRight/></button>
//       <button className={PaginationCircleClassNameV + " rtl:rotate-180 text-[14px]"} onClick={handleGetNextPage}>Next <ChevronRight size={20}/></button>
//     </section>
//   )
// }

// export default Pagination

// const PaginationCircleClassName = 'cursor-pointer selection:bg-transparent selection:text-auto rounded-full border-1 border-muted sm:w-[48px] sm:h-[48px] w-[35px] h-[35px] flex justify-center items-center font-bold hover:bg-primary text-muted-text hover:text-primary-text active:scale-[0.8]';
// const PaginationCircleClassNameV = 'cursor-pointer selection:bg-transparent selection:text-auto rounded-full border-1 border-muted sm:w-[70px] sm:h-[70px] w-[65px] h-[65px] flex justify-center items-center font-bold hover:bg-primary text-muted-text hover:text-primary-text active:scale-[0.8]';