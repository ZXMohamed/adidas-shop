import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';
import { memo } from 'react';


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
    <section className={cn('flex justify-center items-center flex-wrap gap-4 w-full', className)} >
      
      <button className={ "paginationButton paginationPageButton rtl:rotate-180" } onClick={ getPrevPagesList }><ArrowLeft className='max-md:size-[18px]' /></button>
      
      { [...Array(pagesToShow()).keys()].map((offset, inx) => <button key={ inx } className={ "paginationButton paginationPageButton" } onClick={ () => onSelectPage((pos + offset) - 1) }>{ pos + offset }</button>) }
      
      <button className={ "paginationButton paginationPageButton rtl:rotate-180" } onClick={ getNextPagesList }><ArrowRight className='max-md:size-[18px]' /></button>
      
      <button className={ "paginationButton paginationLoadButton text-[14px]" } onClick={ handleGetNextPage } disabled={ !hasNext }>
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

export default memo(Pagination);
