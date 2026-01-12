import React, { memo, useDeferredValue, useState } from 'react';
import {Dropdown,DropdownItem,DropdownMenu,DropdownToggle} from 'reactstrap';
import SearchItem from './searchItem';
import { useTranslation } from 'react-i18next';
import { Search as SearchIcon, SlidersHorizontal } from 'lucide-react';
import { useSearchQuery } from '../../../state/server/product';
import Loading from '../../molecules/loading';

const Search = memo(() => {

    const { t } = useTranslation();
    
    const [searchQuery, setSearchQuery] = useState('');
    const deferredSearchQuery = useDeferredValue(searchQuery);
    
    const [filter, setFilter] = useState("name");

    const [filterDropdownOpen, setFilterDropdownOpen] = useState(false);
    const toggleSearchFilter = () => setFilterDropdownOpen(!filterDropdownOpen);

    const [searchDropdownOpen, setSearchDropdownOpen] = useState(false);
    const toggleSearchResult = () => setSearchDropdownOpen(!searchDropdownOpen);

    const { data, isSuccess, isError, isLoading } = useSearchQuery({ searchString: deferredSearchQuery, filter: filter });

    return (
        <section className="searchsec me-5">

            <Dropdown isOpen={ searchDropdownOpen } direction='down' toggle={ toggleSearchResult } className='searchdropdown h-100 w-100'>
                <DropdownToggle data-toggle="dropdown" tag="div" className='h-100 w-100'>
                    <input type="search" placeholder={ t(`nav.searchBar.placeholder`) } onChange={ (e) => { setSearchQuery(e.currentTarget.value) } } value={ searchQuery } />
                </DropdownToggle>
                <DropdownMenu className='searchdropdownlist'>
                    {isLoading && <Loading/>}
                    { (isSuccess && data) ?
                        Object.keys(data).map((item) => <SearchItem key={ item } id={ item } name={ data[item].name } price={ data[item].price } photo={ data[item].photos[0] } sumRate={ data[item]["sum-rate"] } nRate={ data[item]["n-rate"] } />)
                        :
                        <><SearchFilter filter={ filter } /><EmptyResult filter={ filter } /></>
                    }
                    {isError && <>error</>}
                </DropdownMenu>
            </Dropdown>
            <DropdownToggle className="searchbutton" tag={ "button" } onClick={()=>toggleSearchResult()}><SearchIcon size={18} strokeWidth={3} /></DropdownToggle>

            <Dropdown isOpen={ filterDropdownOpen } toggle={ toggleSearchFilter } direction={ "down" } className='filterdropdown'>
                <DropdownToggle tag={ "button" } className='searchbutton'><SlidersHorizontal size={18} strokeWidth={3} /></DropdownToggle>
                <DropdownMenu className='filterdropdownlist'>
                    <DropdownItem className="dropdown-item" value="Name" onClick={ () => { setFilter("name"); } }>{ t(`nav.searchBar.filter.title`) + t(`nav.searchBar.filter.methods.${filter}`) }</DropdownItem>
                </DropdownMenu>
            </Dropdown>

        </section>
    )
});

export default Search

function SearchFilter({filter}) {
    const { t } = useTranslation();
    return (
        <DropdownItem className="dropdown-item searchdropdownnoitem searchdropdownitem"><span>{ t(`nav.searchBar.filter.title`) + t(`nav.searchBar.filter.methods.${filter}`) }</span></DropdownItem>
    )
}
function EmptyResult() {
    const { t } = useTranslation();
    return (
        <>
            <div className="dropdown-divider"></div>
            <DropdownItem className="dropdown-item searchdropdownnoitem searchdropdownitem"><span>{ t(`nav.searchBar.msgs.empty`) }</span></DropdownItem>
        </>
    )
}