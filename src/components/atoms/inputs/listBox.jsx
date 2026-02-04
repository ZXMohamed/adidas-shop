import { Listbox as ListBoxComponent, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import { CheckIcon, ChevronDown } from 'lucide-react';
import React from 'react'

function ListBox({value, onChange, items}) {
  return (
    <ListBoxComponent value={ value } onChange={ onChange }>
        <ListboxButton className={"xs:text-[18px] border border-muted rounded-md w-100 flex justify-between items-center px-3 py-1 text-primary-text "}>{ value }<ChevronDown size={18}/></ListboxButton>
        <ListboxOptions className={"z-100 w-90 shadow-2xl rounded-md border border-muted text-primary-text"} anchor="bottom start">
            { items.map((item) => {
                return (
                    <ListboxOption key={ item } value={ item } className="max-xs:text-[14px] group flex gap-2 bg-bg data-focus:bg-blue-100 py-3 px-3 hover:text-muted-text">
                        <CheckIcon className="invisible size-5 group-data-selected:visible" />
                        { item }
                    </ListboxOption>
                )
              })
            }
        </ListboxOptions>
    </ListBoxComponent>
  )
}

export default ListBox;