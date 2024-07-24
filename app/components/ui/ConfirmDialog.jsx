// app/components/ConfirmDialog.jsx
'use client'
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline'

export default function ConfirmDialog({ isOpen, onClose, onConfirm, message }) {
  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-10">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-stone-950 bg-opacity-85 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />
      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <DialogPanel
            transition
            className="relative transform overflow-hidden rounded-lg text-left shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-lg data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95 ring-[0.5px] ring-zinc-800"
          >
            <div className="bg-neutral-950 px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
              <div className="sm:flex sm:items-start">
                {/* <div className="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white sm:mx-0 sm:h-10 sm:w-10">
                  <ExclamationTriangleIcon aria-hidden="true" className="h-6 w-6 text-red-600" />
                </div> */}
                <div className="py-2 text-center sm:ml-4 sm:mt-0 sm:text-left">
                  <DialogTitle as="h4" className="text-lg font-bold leading-6 text-white">
                    {message.title}
                  </DialogTitle>
                  <div className="mt-2">
                    <p className="text-base text-zinc-400">{message.body}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-neutral-950 px-4 py-6 sm:flex sm:flex-row-reverse sm:px-6">
              <button
                type="button"
                onClick={() => {
                  onConfirm()
                  onClose()
                }}
                className="inline-flex w-full justify-center rounded-md bg-red-600 px-5 py-2 text-base font-semibold text-white shadow-sm hover:bg-red-700 sm:ml-3 sm:w-auto"
              >
                {message.confirmText}
              </button>
              <button
                type="button"
                data-autofocus
                onClick={onClose}
                className="mt-3 inline-flex w-full justify-center rounded-md bg-stone-950 px-5 py-2 text-base font-semibold text-white shadow-sm hover:bg-stone-900 sm:mt-0 sm:w-auto ring-[0.5px] ring-stone-600"
              >
                {message.cancelText}
              </button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  )
}