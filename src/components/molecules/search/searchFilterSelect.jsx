import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react';
import React, { memo } from 'react'
import { useTranslation } from 'react-i18next';
import CircleButton from '../../atoms/buttons/circleButton';
import { SlidersHorizontal } from 'lucide-react';

function SearchFilterSelect({ filterList = [], onChangeFilter = () => { } }) {
    
    const { t } = useTranslation();
    
    return (
        <Listbox as="div" placement={ "bottom-start" }>
            <ListboxButton as="div">
                <CircleButton className="navBarSearchButton" aria-label="filter">
                    <SlidersHorizontal size={ 18 } strokeWidth={ 3 } />
                </CircleButton>
            </ListboxButton>
            <ListboxOptions anchor="bottom" className='bg-accent p-1 rounded-lg z-1000'>
                { filterList.map((filter,inx) => <ListboxOption key={inx} value={filter} onClick={ () => { onChangeFilter(filter) } } className='hover:bg-secondary px-3 py-2 rounded-lg text-primary-text'>{ t(`nav.searchBar.filter.title`) + t(`nav.searchBar.filter.methods.${filter}`) }</ListboxOption>)}
            </ListboxOptions>
        </Listbox>
    )
}

export default memo(SearchFilterSelect);