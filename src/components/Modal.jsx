import { useLayoutEffect, useRef } from 'react'
import { X } from 'lucide-react'

// Native dialogs handle the focus trap, background inertness and Escape.
export default function Modal({ title, children, onDismiss }) {
  const dialog = useRef(null)
  useLayoutEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])
  return (
    <dialog className="modal" ref={dialog} aria-labelledby="modal-title"
      onCancel={onDismiss} onClick={e => { if (e.target === e.currentTarget) onDismiss() }}>
      <div className="modal-inner">
        <header>
          <h3 id="modal-title">{title}</h3>
          <button type="button" className="icon-button" onClick={onDismiss} aria-label="Close dialog">
            <X size={20} />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  )
}
