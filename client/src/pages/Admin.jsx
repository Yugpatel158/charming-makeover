import { useCallback, useEffect, useState } from "react";
import { Icon, LogoMark } from "../components/Icons.jsx";
import { Field, Loading, Stars } from "../components/ui.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { api } from "../lib/api.js";

const TOKEN_KEY = "cm_admin_token";
const STATUSES = ["new", "confirmed", "completed", "cancelled"];

const fmtDate = (iso) =>
  iso ? new Date(iso.length === 10 ? `${iso}T00:00:00` : iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—";
const fmtDateTime = (iso) =>
  new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
const waLink = (phone) => {
  let d = String(phone).replace(/\D/g, "");
  if (d.length === 10) d = `91${d}`;
  return `https://wa.me/${d}`;
};

function Login({ onLogin }) {
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api.get("/admin/verify", { token });
      sessionStorage.setItem(TOKEN_KEY, token);
      onLogin(token);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="admin-login">
      <form className="card-form" onSubmit={submit}>
        <LogoMark className="admin-login-mark" />
        <h3>Studio Dashboard</h3>
        <p className="form-note">Enter the admin token from <code>server/.env</code>.</p>
        <Field label="Admin token" name="token" type="password" value={token} onChange={(e) => setToken(e.target.value)} autoComplete="current-password" required />
        {error && <p className="form-error" role="alert">{error}</p>}
        <button type="submit" className="btn btn-gold btn-block" disabled={busy || !token}>
          {busy ? "Checking…" : "Sign In"}
        </button>
      </form>
    </div>
  );
}

function Bookings({ items, onUpdate, onDelete }) {
  const [filter, setFilter] = useState("all");
  const list = filter === "all" ? items : items.filter((b) => b.status === filter);
  return (
    <>
      <div className="filters left small">
        {["all", ...STATUSES].map((s) => (
          <button key={s} className={filter === s ? "is-active" : ""} onClick={() => setFilter(s)}>
            {s} {s !== "all" && `(${items.filter((b) => b.status === s).length})`}
          </button>
        ))}
      </div>
      {list.length === 0 && <p className="empty-note">No bookings here yet.</p>}
      <div className="admin-list">
        {list.map((b) => (
          <article key={b.id} className={`admin-card status-${b.status}`}>
            <header>
              <div>
                <span className="admin-ref">{b.reference}</span>
                <h4>{b.name}</h4>
                <span className="admin-meta">Received {fmtDateTime(b.createdAt)}</span>
              </div>
              <select value={b.status} onChange={(e) => onUpdate(b.id, { status: e.target.value })} aria-label="Booking status">
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </header>
            <dl>
              <div><dt>Service</dt><dd>{b.serviceTitle}</dd></div>
              <div><dt>Event date</dt><dd>{fmtDate(b.date)}{b.time && ` · ${b.time}`}</dd></div>
              <div><dt>Location</dt><dd>{b.location === "Other city in Gujarat" ? b.city : b.location}{b.venue && ` · ${b.venue}`}</dd></div>
              <div><dt>People</dt><dd>{b.people}</dd></div>
              {b.email && <div><dt>Email</dt><dd><a href={`mailto:${b.email}`}>{b.email}</a></dd></div>}
            </dl>
            {b.message && <p className="admin-msg">{b.message}</p>}
            <footer>
              <a href={`tel:${b.phone}`} className="btn btn-dark btn-sm"><Icon.Phone className="btn-icon" /> {b.phone}</a>
              <a href={waLink(b.phone)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm"><Icon.WhatsApp className="btn-icon" /> WhatsApp</a>
              <button className="link-danger" onClick={() => window.confirm(`Delete booking ${b.reference}?`) && onDelete(b.id)}>Delete</button>
            </footer>
          </article>
        ))}
      </div>
    </>
  );
}

function Messages({ items, onUpdate, onDelete }) {
  if (items.length === 0) return <p className="empty-note">No messages yet.</p>;
  return (
    <div className="admin-list">
      {items.map((m) => (
        <article key={m.id} className={`admin-card ${m.read ? "is-read" : "is-unread"}`}>
          <header>
            <div>
              <h4>{m.name}</h4>
              <span className="admin-meta">{fmtDateTime(m.createdAt)}{(m.subjectTitle || m.subject) && ` · ${m.subjectTitle || m.subject}`}</span>
            </div>
            {!m.read && <span className="pill">New</span>}
          </header>
          {m.message && <p className="admin-msg">{m.message}</p>}
          <footer>
            {m.phone && <a href={`tel:${m.phone}`} className="btn btn-dark btn-sm"><Icon.Phone className="btn-icon" /> {m.phone}</a>}
            {m.email && <a href={`mailto:${m.email}`} className="btn btn-ghost btn-sm"><Icon.Mail className="btn-icon" /> {m.email}</a>}
            <button className="link-plain" onClick={() => onUpdate(m.id, { read: !m.read })}>Mark as {m.read ? "unread" : "read"}</button>
            <button className="link-danger" onClick={() => window.confirm("Delete this message?") && onDelete(m.id)}>Delete</button>
          </footer>
        </article>
      ))}
    </div>
  );
}

function ReviewsAdmin({ items, onUpdate, onDelete }) {
  if (items.length === 0) return <p className="empty-note">No reviews yet.</p>;
  return (
    <div className="admin-list">
      {items.map((r) => (
        <article key={r.id} className={`admin-card ${r.approved ? "is-read" : "is-unread"}`}>
          <header>
            <div>
              <h4>{r.name}{r.city && <small> · {r.city}</small>}</h4>
              <span className="admin-meta">{fmtDateTime(r.createdAt)}</span>
            </div>
            <span className={`pill ${r.approved ? "pill-ok" : ""}`}>{r.approved ? "Published" : "Pending"}</span>
          </header>
          <Stars value={r.rating} />
          <p className="admin-msg">{r.message}</p>
          <footer>
            <button className={`btn btn-sm ${r.approved ? "btn-ghost" : "btn-gold"}`} onClick={() => onUpdate(r.id, { approved: !r.approved })}>
              {r.approved ? "Unpublish" : "Approve & publish"}
            </button>
            <button className="link-danger" onClick={() => window.confirm("Delete this review?") && onDelete(r.id)}>Delete</button>
          </footer>
        </article>
      ))}
    </div>
  );
}

export default function Admin() {
  usePageMeta("Admin", "", { noindex: true });
  const [token, setToken] = useState(() => sessionStorage.getItem(TOKEN_KEY) || "");
  const [tab, setTab] = useState("bookings");
  const [data, setData] = useState({ bookings: [], messages: [], reviews: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const logout = useCallback(() => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken("");
  }, []);

  const handleError = useCallback(
    (err) => {
      if (err.status === 401) logout();
      setError(err.message);
    },
    [logout]
  );

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const [bookings, messages, reviews] = await Promise.all([
        api.get("/admin/bookings", { token }),
        api.get("/admin/messages", { token }),
        api.get("/admin/reviews", { token }),
      ]);
      setData({ bookings, messages, reviews });
    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  }, [token, handleError]);

  useEffect(() => {
    load();
  }, [load]);

  const update = (kind) => async (id, patch) => {
    try {
      const item = await api.patch(`/admin/${kind}/${id}`, patch, { token });
      setData((d) => ({ ...d, [kind]: d[kind].map((x) => (x.id === id ? item : x)) }));
    } catch (err) {
      handleError(err);
    }
  };

  const remove = (kind) => async (id) => {
    try {
      await api.del(`/admin/${kind}/${id}`, { token });
      setData((d) => ({ ...d, [kind]: d[kind].filter((x) => x.id !== id) }));
    } catch (err) {
      handleError(err);
    }
  };

  if (!token) {
    return (
      <section className="admin-page">
        <Login onLogin={setToken} />
      </section>
    );
  }

  const counts = {
    bookings: data.bookings.filter((b) => b.status === "new").length,
    messages: data.messages.filter((m) => !m.read).length,
    reviews: data.reviews.filter((r) => !r.approved).length,
  };

  return (
    <section className="admin-page">
      <div className="container">
        <div className="admin-head">
          <div>
            <p className="eyebrow">Studio Dashboard</p>
            <h1 className="section-title">Welcome <em>back</em></h1>
          </div>
          <div className="admin-head-actions">
            <button className="btn btn-ghost btn-sm" onClick={load} disabled={loading}>{loading ? "Refreshing…" : "Refresh"}</button>
            <button className="btn btn-dark btn-sm" onClick={logout}>Sign out</button>
          </div>
        </div>

        <div className="admin-stats">
          <button className={tab === "bookings" ? "is-active" : ""} onClick={() => setTab("bookings")}>
            <span className="stat-num">{data.bookings.length}</span>
            <span className="stat-label">Bookings</span>
            {counts.bookings > 0 && <span className="stat-badge">{counts.bookings} new</span>}
          </button>
          <button className={tab === "messages" ? "is-active" : ""} onClick={() => setTab("messages")}>
            <span className="stat-num">{data.messages.length}</span>
            <span className="stat-label">Messages</span>
            {counts.messages > 0 && <span className="stat-badge">{counts.messages} unread</span>}
          </button>
          <button className={tab === "reviews" ? "is-active" : ""} onClick={() => setTab("reviews")}>
            <span className="stat-num">{data.reviews.length}</span>
            <span className="stat-label">Reviews</span>
            {counts.reviews > 0 && <span className="stat-badge">{counts.reviews} pending</span>}
          </button>
        </div>

        {error && <p className="form-error" role="alert">{error}</p>}
        {loading && data.bookings.length + data.messages.length + data.reviews.length === 0 ? (
          <Loading />
        ) : (
          <>
            {tab === "bookings" && <Bookings items={data.bookings} onUpdate={update("bookings")} onDelete={remove("bookings")} />}
            {tab === "messages" && <Messages items={data.messages} onUpdate={update("messages")} onDelete={remove("messages")} />}
            {tab === "reviews" && <ReviewsAdmin items={data.reviews} onUpdate={update("reviews")} onDelete={remove("reviews")} />}
          </>
        )}
      </div>
    </section>
  );
}
