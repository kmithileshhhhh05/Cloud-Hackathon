import { createPortal } from "react-dom";

function SuccessModal({ title, description, onClose }) {
  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="success-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="success-icon">✓</div>
        <div className="success-title">{title}</div>
        <div className="success-desc">{description}</div>
      </div>
    </div>,
    document.body
  );
}

export default SuccessModal;
