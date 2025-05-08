import React, { useRef } from "react";

type ModalProps = {
    children : React.ReactNode,
    label? : string,
    openButtonName? : string,
    closeButtonName? : string
}

export const Modal = ( {children, label, openButtonName, closeButtonName} : ModalProps ) => {
    const modalRef = useRef<HTMLDialogElement | null>(null)

    function toggleModal() {
        if(modalRef.current?.open)
            return modalRef.current.close()
        return modalRef.current?.showModal()
    }

    return <>
        <button onClick={toggleModal}> {openButtonName || 'Open'} </button>
        <dialog id={label} className='modal' ref={modalRef}>
            <button onClick={toggleModal}> {closeButtonName || 'Close'} </button>
            {children}
        </dialog>
    </>
}