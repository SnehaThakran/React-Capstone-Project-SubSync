import { useState, useMemo } from "react";
import { useSubscriptions } from "../context/SubscriptionContext";
import AddSubscriptionForm from "../components/AddSubscriptionForm";
import SubscriptionCard from "../components/SubscriptionCard";
import StatsBar from "../components/StatsBar";

const PAGE_SIZE = 6;

export default function Dashboard() {
  const { subs, addSub, deleteSub, editSub } = useSubscriptions();
  const [showForm, setShowForm] = useState(false);
  const [search,   setSearch]   = useState("");
  const [sortBy,   setSortBy]   = useState("name");
  const [page,     setPage]     = useState(1);

  const handleDelete = (id) => {
    if (!window.confirm("Delete this subscription?")) return;
    deleteSub(id);
  };

  // Memoized filter + sort — only recomputes when subs/search/sortBy changes
  const filtered = useMemo(() => {
    return subs
      .filter((s) => s.name.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => {
        if (sortBy === "name") return a.name.localeCompare(b.name);
        if (sortBy === "cost") return Number(b.cost) - Number(a.cost);
        if (sortBy === "renewal") {
          if (!a.renewal) return 1;
          if (!b.renewal) return -1;
          return new Date(a.renewal) - new Date(b.renewal);
        }
        return 0;
      });
  }, [subs, search, sortBy]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Reset to page 1 when search/sort changes
  const handleSearch = (val) => { setSearch(val); setPage(1); };
  const handleSort   = (val) => { setSortBy(val); setPage(1); };

  return (
    <main className="main-content">
      {/* Add button */}
      <div className="page-actions">
        <button
          className="btn-primary"
          onClick={() => setShowForm((v) => !v)}
        >
          {showForm ? "✕ Close" : "+ New Entry"}
        </button>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="form-wrapper">
          <AddSubscriptionForm
            onAdd={(sub) => { addSub(sub); setShowForm(false); }}
            onClose={() => setShowForm(false)}
          />
        </div>
      )}

      {/* Stats */}
      <StatsBar />

      {/* Subscriptions list */}
      <section className="list-section">
        <div className="list-header">
          <h2 className="section-title">
            Active <span className="section-title-gold">Subscriptions</span>
          </h2>
          <div className="list-controls">
            <input
              className="search-input"
              placeholder="Search entries..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />
            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => handleSort(e.target.value)}
            >
              <option value="name">Sort: Name</option>
              <option value="cost">Sort: Cost ↓</option>
              <option value="renewal">Sort: Renewal</option>
            </select>
          </div>
        </div>

        {paginated.length === 0 ? (
          <div className="empty-state">
            <span>◇</span>
            <p>
              {subs.length === 0
                ? "No subscriptions recorded. Add your first entry."
                : "No entries match your search."}
            </p>
          </div>
        ) : (
          <>
            <div className="cards-grid">
              {paginated.map((s) => (
                <SubscriptionCard
                  key={s.id}
                  sub={s}
                  onDelete={() => handleDelete(s.id)}
                  onEdit={(updated) => editSub(s.id, updated)}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="pagination">
                <button
                  className="page-btn"
                  disabled={page === 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  ← Prev
                </button>
                <div className="page-numbers">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      className={`page-num ${p === page ? "page-num-active" : ""}`}
                      onClick={() => setPage(p)}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <button
                  className="page-btn"
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}