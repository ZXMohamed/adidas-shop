import React, { memo, useDeferredValue, useState } from 'react';
import SearchItem from './searchItem';
import { useTranslation } from 'react-i18next';
import { Search as SearchIcon, SlidersHorizontal } from 'lucide-react';
import { useSearchProductQuery } from '../../../state/server/product';
import Loading from '../../atoms/loading';
import CircleButton from '../../atoms/buttons/circleButton';
import { Listbox, ListboxButton, ListboxOption, ListboxOptions} from '@headlessui/react';


const Search = memo(() => {

    const { t } = useTranslation();
    
    const [searchQuery, setSearchQuery] = useState('');
    const deferredSearchQuery = useDeferredValue(searchQuery);
    
    const [filter, setFilter] = useState("name");

    const [searchDropdownOpen, setSearchDropdownOpen] = useState(false);
    const toggleSearchResult = () => setSearchDropdownOpen(!searchDropdownOpen);

    const { data, isSuccess, isError, isLoading } = useSearchProductQuery({ searchString: deferredSearchQuery, filter: filter });

    return (
        <section className="flex lg:flex-nowrap flex-wrap gap-3 items-center" onBlur={ (e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
                setSearchDropdownOpen(false)
            }
        } }>

            <section className='relative top-0 flex flex-col items-center animate-faster' >
                <input type="search" placeholder={ t(`nav.searchBar.placeholder`) } className="w-full sm:w-100 lg:w-70 xl:w-100 h-9 bg-bg rounded-2xl px-4 text-primary-text placeholder:text-muted-text hover:shadow-none!" onChange={ (e) => { setSearchQuery(e.currentTarget.value) } } onFocus={()=>{setSearchDropdownOpen(true)}} value={ searchQuery } />
                { searchDropdownOpen && <ul className='absolute z-1100 top-[35px] w-[95%] sm:w-100 bg-primary-opacity rounded-2xl mt-2'>
                    { isLoading && <Loading className="py-5" /> }
                    { (isSuccess && data) ?
                        Object.keys(data).map((item) => <SearchItem key={ item } id={ item } name={ data[item].name } price={ data[item].price } photo={ data[item].photos[0] } sumRate={ data[item]["sum-rate"] } nRate={ data[item]["n-rate"] } />)
                        :
                        <><SearchFilter filter={ filter } /><EmptyResult filter={ filter } /></>
                    }
                    { isError && <>error</> }
                </ul> }
            </section>
            
            <CircleButton className="p-0 text-primary-text bg-primary" onClick={ () => toggleSearchResult() }>
                <SearchIcon size={ 18 } strokeWidth={ 3 } />
            </CircleButton>

            <Listbox as="div" placement={ "bottom-start" } className=''>
                <ListboxButton as="div">
                    <CircleButton className="p-0 text-primary-text bg-primary">
                        <SlidersHorizontal size={ 18 } strokeWidth={ 3 } />
                    </CircleButton>
                    </ListboxButton>
                    <ListboxOptions anchor="bottom" className='bg-accent p-1 rounded-lg z-[1100] '>
                    <ListboxOption value="Name" className='hover:bg-secondary px-3 py-2 rounded-lg text-primary-text' onClick={ () => { setFilter("name"); } }>{ t(`nav.searchBar.filter.title`) + t(`nav.searchBar.filter.methods.${filter}`) }</ListboxOption>
                </ListboxOptions>
            </Listbox>

        </section>
    )
});

export default Search

function SearchFilter({filter}) {
    const { t } = useTranslation();
    return (
        <li className="px-5 py-3 mb-1 bg-accent rounded-lg text-primary-text"><span>{ t(`nav.searchBar.filter.title`) + t(`nav.searchBar.filter.methods.${filter}`) }</span></li>
    )
}
function EmptyResult() {
    const { t } = useTranslation();
    return (
        <>
            <li className="px-5 py-3 bg-accent rounded-lg text-primary-text"><span>{ t(`nav.searchBar.msgs.empty`) }</span></li>
        </>
    )
}