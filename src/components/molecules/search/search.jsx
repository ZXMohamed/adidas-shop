import React, { memo, useCallback, useDeferredValue, useState } from 'react';
import {Dropdown,DropdownItem,DropdownMenu,DropdownToggle} from 'reactstrap';
import SearchItem from './searchItem';
import { useTranslation } from 'react-i18next';
import { Search as SearchIcon, SlidersHorizontal } from 'lucide-react';
import { useSearchProductQuery } from '../../../state/server/product';
import Loading from '../../atoms/loading';
import { selectedProductActions } from '../../../state/client/selectedProduct';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';

const Search = memo(() => {

    const { t } = useTranslation();

    const goto = useNavigate();

    const dispatch = useDispatch();
    
    const [searchQuery, setSearchQuery] = useState('');
    const deferredSearchQuery = useDeferredValue(searchQuery);
    
    const [filter, setFilter] = useState("name");

    const [filterDropdownOpen, setFilterDropdownOpen] = useState(false);
    const toggleSearchFilter = () => setFilterDropdownOpen(!filterDropdownOpen);

    const [searchDropdownOpen, setSearchDropdownOpen] = useState(false);
    const toggleSearchResult = () => setSearchDropdownOpen(!searchDropdownOpen);

    const { data, isSuccess, isError, isLoading } = useSearchProductQuery({ searchString: deferredSearchQuery, filter: filter });

    const viewProduct = useCallback((id, data) => {
        dispatch(selectedProductActions.ViewProduct({ id: id, data: data }));
        goto(`/store/${data["name"].toLowerCase()}/${id}/details`)
    }, [goto, dispatch]);

    return (
        <section className="searchsec me-5">

            <Dropdown isOpen={ searchDropdownOpen } direction='down' toggle={ toggleSearchResult } className='searchdropdown h-100 w-100'>
                <DropdownToggle data-toggle="dropdown" tag="div" className='h-100 w-100'>
                    <input type="search" placeholder={ t(`nav.searchBar.placeholder`) } onChange={ (e) => { setSearchQuery(e.currentTarget.value) } } value={ searchQuery } />
                </DropdownToggle>
                <DropdownMenu className='searchdropdownlist'>
                    {isLoading && <Loading/>}
                    { (isSuccess && data) ?
                        Object.keys(data).map((id) => <SearchItem key={ id } id={ id } data={ data[id] } onClick={ viewProduct } />)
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