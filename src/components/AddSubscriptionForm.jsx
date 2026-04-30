import { useState } from "react";
import { CATEGORIES, CATEGORY_ICONS } from "../utils/helpers";

export default function AddSubscriptionForm({ onAdd, onClose, editData }) {
  const [form, setForm] = useState(
    editData || { name: "", cost: "", renewal: "", category: "Streaming" }
  );
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError("Service name is required.");
    if (!form.cost || isNaN(form.cost) || Number(form.cost) <= 0)
      return setError("Enter a valid cost greater than 0.");

    onAdd({ ...form, cost: Number(form.cost) });
    setForm({ name: "", cost: "", renewal: "", category: "Streaming" });
    setError("");
    if (onClose) onClose();
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h2 className="form-title">
        {editData ? "✏️ Edit Subscription" : "➕ Add Subscription"}
      </h2>

      {error && <p className="form-error">{error}</p>}

      <div className="form-grid">
        <div className="form-group">
          <label>Service Name</label>
          <input
            name="name"
            placeholder="e.g. Netflix, Spotify"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Monthly Cost (₹)</label>
          <input
            name="cost"
            type="number"
            placeholder="e.g. 199"
            value={form.cost}
            onChange={handleChange}
            min="0"
            step="0.01"
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {CATEGORY_ICONS[cat]} {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Renewal Date</label>
          <input
            name="renewal"
            type="date"
            value={form.renewal}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-actions">
        {onClose && (
          <button type="button" className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn-add">
          {editData ? "Save Changes" : "Add Subscription"}
        </button>
      </div>
    </form>
  );
}