import React, { useEffect, useRef } from "react";

const OptionModal = ({
  selectedOption,
  handleClearSelectedOption,
  handlePickAgain,
  canPickAgain,
}) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedOption) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedOption]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      handleClearSelectedOption();
    };

    dialog.addEventListener("close", handleClose);

    // Progressive enhancement fallback for browsers without <dialog closedby="any">
    let removeLightDismiss = null;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      removeLightDismiss = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (removeLightDismiss) removeLightDismiss();
    };
  }, [handleClearSelectedOption]);

  return (
    <dialog
      ref={dialogRef}
      className="apple-dialog"
      closedby="any"
      aria-labelledby="selected-option-title"
    >
      <h1 id="selected-option-title" className="modal__eyebrow">
        Chosen for you
      </h1>
      {selectedOption && <p className="modal__body">{selectedOption}</p>}
      <div className="modal__actions">
        {canPickAgain && (
          <button
            type="button"
            className="button button--secondary"
            onClick={handlePickAgain}
          >
            Pick Again
          </button>
        )}
        <button
          type="button"
          className="button"
          autoFocus
          onClick={() => dialogRef.current?.close()}
        >
          Done
        </button>
      </div>
    </dialog>
  );
};

export default OptionModal;
