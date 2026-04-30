import { useState } from "react";
import {
  renewalLabel,
  renewalClass,
  formatDate,
  CATEGORY_ICONS,
} from "../utils/helpers";
import AddSubscriptionForm from "./AddSubscriptionForm";

export default function SubscriptionCard({ sub, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const label = renewalLabel(sub.renewal);
  const rClass = renewalClass(sub.renewal);
  const icon = CATEGORY_ICONS[sub.category] || "📦";

  const handleEdit = (updated) => {
    onEdit(updated);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="card card-editing">
        <AddSubscriptionForm
          editData={sub}
          onAdd={handleEdit}
          onClose={() => setIsEditing(false)}
        />
      </div>
    );
  }

  return (
    <div className={`card ${rClass}`}>
      <div className="card-header">
        <span className="card-icon">{icon}</span>
        <div className="card-title-group">
          <h3 className="card-name">{sub.name}</h3>
          <span className="card-category">{sub.category || "Other"}</span>
        </div>
        <span className="card-cost">₹{Number(sub.cost).toFixed(2)}</span>
      </div>

      <div className="card-footer">
        <div className="renewal-info">
          <span className="renewal-date">📅 {formatDate(sub.renewal)}</span>
          {label && (
            <span className={`renewal-badge ${rClass}`}>{label}</span>
          )}
        </div>
        <div className="card-actions">
          <button
            className="btn-edit"
            onClick={() => setIsEditing(true)}
            title="Edit"
          >
            ✏️ Edit
          </button>
          <button
            className="btn-delete"
            onClick={onDelete}
            title="Delete"
          >
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
}