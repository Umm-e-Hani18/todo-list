export default function ConfirmModal({
  open,
  message,
  onYes,
  onNo,
}) {
  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Confirmation</h3>
        <p>{message}</p>

        <div className="modal-actions">
          <button className="no-btn" onClick={onNo}>
            No
          </button>
          <button className="yes-btn" onClick={onYes}>
            Yes
          </button>
        </div>
      </div>
    </div>
  );
}