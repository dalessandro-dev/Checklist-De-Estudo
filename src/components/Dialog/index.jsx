import { IconClose } from "../icons";
import TodoContext from "../TodoProvider/TodoContext";
import { use, useEffect, useRef } from "react";
import "./dialog.css";

export function Dialog({ isOpen, children }) {
  const dialogRef = useRef(null);
  const { closeDialog } = use(TodoContext);

  useEffect(() => {
    if (isOpen) {
      dialogRef.current.showModal();
    } else {
      dialogRef.current.close();
    }
  }, [isOpen]);

  const handleBackdropClick = (event) => {
    const rect = dialogRef.current.getBoundingClientRect();

    const isInDialog =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;

    if (!isInDialog) {
      closeDialog();
    }
  };

  return (
    <dialog
      className="dialog"
      ref={dialogRef}
      onCancel={closeDialog}
      onClick={handleBackdropClick}
    >
      <div className="close-button-wrapper">
        <button className="close-button" onClick={closeDialog} autoFocus>
          <IconClose />
        </button>
      </div>
      {children}
    </dialog>
  );
}
