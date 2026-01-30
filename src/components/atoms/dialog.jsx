import React from 'react'
import { Dialog as DialogComponent, DialogPanel, DialogTitle } from '@headlessui/react'
import { Button } from '@material-tailwind/react'

function Dialog({ open, onClose, title, children }) {
  return (
    <DialogComponent open={open} as="section" className="relative z-1100 focus:outline-none" onClose={onClose}>
      <div className="fixed inset-0 z-100 w-screen overflow-y-hidden">
        <div className="flex min-h-full items-center justify-center xs:p-4 p-1">
          <DialogPanel transition className="gap-y-4 flex flex-col w-full max-w-md shadow-xl rounded-xl bg-bg sm:p-6 px-3 py-6 animateFast data-closed:transform-[scale(95%)] data-closed:opacity-0">
            <DialogTitle as="h2" className="xs:text-[20px] font-bold text-primary-text">{ title }</DialogTitle>
            { children }
            <div className='w-full flex justify-end'>
              <Button className="cursor-pointer inline-flex items-center gap-2 rounded-md bg-error text-bg px-3 py-1.5 focus:not-data-focus:outline-none data-focus:outline max-xs:text-[14px]" onClick={onClose}>Close</Button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </DialogComponent>
  )
}

export default Dialog