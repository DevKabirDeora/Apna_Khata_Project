import './Modal.css';

function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (

    <div className="modal-overlay-backdrop" onClick={onClose}>
      <div className="modal-dialog-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-bar">
          <h3 className="modal-title-text">{title}</h3>
          <button
            className="modal-close-btn"
            onClick={onClose}
            type="button"
            aria-label="Close modal"
          >
            x
          </button>
        </div>
        <div className="modal-body-content">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Modal;
