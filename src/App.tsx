import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
type Category = "Sports" | "Arts" | "Music" | "Dance" | "Coding" | "Language";

type Class = {
  id: number;
  name: string;
  provider: string;
  category: Category;
  age: string;
  price: number;
  rating: number;
  reviews: number;
  location: string;
  schedule: string[];
  description: string;
  instructor: string;
  spots: number;
};

type Booking = {
  cls: Class;
  slot: string;
  childName: string;
  childAge?: string;
  parentName?: string;
  email: string;
};


const CATEGORIES = ["All", "Sports", "Arts", "Music", "Dance", "Coding", "Language"];

const CLASSES: Class[] = [
  { id: 1, name: "Soccer Tots", provider: "Goal Stars FC", category: "Sports", age: "4–7", price: 18, rating: 4.8, reviews: 124, location: "Cedar Park, TX", schedule: ["Mon 10am", "Wed 4pm", "Sat 9am"], description: "High-energy soccer fundamentals for little ones. Kids learn dribbling, passing, and teamwork in a fun, supportive environment.", instructor: "Coach Maria S.", spots: 4 },
  { id: 2, name: "Junior Painting", provider: "Little Picasso Studio", category: "Arts", age: "5–10", price: 22, rating: 4.9, reviews: 87, location: "Georgetown, TX", schedule: ["Tue 3pm", "Thu 3pm", "Sat 11am"], description: "Explore colors, textures, and creativity through painting, collage, and mixed media. All supplies included.", instructor: "Ms. Tara B.", spots: 8 },
  { id: 3, name: "Piano Beginners", provider: "Harmony Music School", category: "Music", age: "6–12", price: 35, rating: 4.7, reviews: 56, location: "Round Rock, TX", schedule: ["Mon 4pm", "Wed 5pm", "Fri 4pm"], description: "Learn piano fundamentals including notes, rhythm, and basic songs. Perfect for first-time players.", instructor: "Mr. James K.", spots: 2 },
  { id: 4, name: "Hip Hop Dance", provider: "Move It Dance Studio", category: "Dance", age: "7–14", price: 20, rating: 4.6, reviews: 201, location: "Georgetown, TX", schedule: ["Tue 5pm", "Thu 5pm", "Sat 1pm"], description: "Learn popular hip hop moves and routines in an energetic class. No experience necessary!", instructor: "Ms. Lena V.", spots: 6 },
  { id: 5, name: "Scratch Coding", provider: "Code Wizards Jr.", category: "Coding", age: "8–12", price: 28, rating: 4.9, reviews: 143, location: "Cedar Park, TX", schedule: ["Sat 10am", "Sun 11am"], description: "Build games and animations with Scratch. Kids learn logic, sequencing, and creative problem-solving.", instructor: "Mr. Anil R.", spots: 5 },
  { id: 6, name: "Spanish for Kids", provider: "Hola Language Center", category: "Language", age: "4–9", price: 16, rating: 4.5, reviews: 38, location: "Georgetown, TX", schedule: ["Mon 3pm", "Wed 3pm"], description: "Fun, play-based Spanish learning through songs, games, and stories. Build a strong foundation early!", instructor: "Ms. Sofia M.", spots: 10 },
  { id: 7, name: "Gymnastics Intro", provider: "FlipKids Gym", category: "Sports", age: "4–8", price: 24, rating: 4.8, reviews: 95, location: "Round Rock, TX", schedule: ["Tue 10am", "Thu 10am", "Sat 9am"], description: "Cartwheels, balance beams, and tumbling in a fully padded, safe gym. Builds coordination and confidence.", instructor: "Coach Dana L.", spots: 3 },
  { id: 8, name: "Clay & Sculpting", provider: "Little Picasso Studio", category: "Arts", age: "6–12", price: 25, rating: 4.7, reviews: 61, location: "Georgetown, TX", schedule: ["Mon 4pm", "Sat 2pm"], description: "Get hands-on with clay! Kids create 3D sculptures, pots, and characters. All clay and tools provided.", instructor: "Ms. Tara B.", spots: 7 },
];

const AGE_GROUPS = ["All ages", "3–5", "6–8", "9–12"];

const COLORS = {
  Sports: "#e0f2fe",
  Arts: "#fce7f3",
  Music: "#ede9fe",
  Dance: "#fef9c3",
  Coding: "#dcfce7",
  Language: "#ffedd5",
};
const TEXT_COLORS = {
  Sports: "#0369a1",
  Arts: "#be185d",
  Music: "#6d28d9",
  Dance: "#854d0e",
  Coding: "#166534",
  Language: "#9a3412",
};

function Badge({ category }: { category: Category }) {
  return (
    <span style={{
      background: COLORS[category] || "#f1f5f9",
      color: TEXT_COLORS[category] || "#334155",
      fontSize: 11, fontWeight: 500, padding: "2px 8px",
      borderRadius: 20, display: "inline-block"
    }}>{category}</span>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <span style={{ color: "#f59e0b", fontSize: 13 }}>
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
      <span style={{ color: "#6b7280", marginLeft: 4, fontSize: 12 }}>{rating}</span>
    </span>
  );
}

function ClassCard({ cls, onClick }: { cls: Class; onClick: (cls: Class) => void }) {
  return (
    <div onClick={() => onClick(cls)} style={{
      border: "1px solid #e5e7eb", borderRadius: 16, overflow: "hidden",
      cursor: "pointer", background: "#fff", transition: "box-shadow 0.15s",
    }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.10)"}
      onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
    >
      <div style={{
        background: COLORS[cls.category] || "#f1f5f9",
        height: 80, display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 36
      }}>
        {cls.category === "Sports" ? "⚽" : cls.category === "Arts" ? "🎨" : cls.category === "Music" ? "🎹" : cls.category === "Dance" ? "💃" : cls.category === "Coding" ? "💻" : "🌍"}
      </div>
      <div style={{ padding: "12px 14px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
          <span style={{ fontWeight: 600, fontSize: 15, color: "#111827" }}>{cls.name}</span>
          <Badge category={cls.category} />
        </div>
        <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 6 }}>{cls.provider}</div>
        <StarRating rating={cls.rating} />
        <span style={{ fontSize: 12, color: "#9ca3af", marginLeft: 4 }}>({cls.reviews})</span>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
          <span style={{ fontSize: 13, color: "#374151" }}>Ages {cls.age}</span>
          <span style={{ fontWeight: 700, fontSize: 16, color: "#2563eb" }}>${cls.price}/class</span>
        </div>
        <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>📍 {cls.location}</div>
        {cls.spots <= 4 && <div style={{ fontSize: 12, color: "#dc2626", marginTop: 4, fontWeight: 500 }}>🔥 Only {cls.spots} spots left!</div>}
      </div>
    </div>
  );
}

function ClassDetail({cls, onBack, onBook,}: {
  cls: Class;
  onBack: () => void;
  onBook: (cls: Class) => void;
}) {
  return (
    <div style={{ padding: "0 0 2rem" }}>
      <button onClick={onBack} style={{
        background: "none", border: "none", cursor: "pointer",
        color: "#2563eb", fontSize: 14, padding: "0 0 16px", display: "flex", alignItems: "center", gap: 4
      }}>← Back to classes</button>
      <div style={{ background: COLORS[cls.category], borderRadius: 16, height: 120, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56, marginBottom: 20 }}>
        {cls.category === "Sports" ? "⚽" : cls.category === "Arts" ? "🎨" : cls.category === "Music" ? "🎹" : cls.category === "Dance" ? "💃" : cls.category === "Coding" ? "💻" : "🌍"}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
        <div>
          <h2 style={{ margin: "0 0 4px", fontSize: 22, fontWeight: 700, color: "#111827" }}>{cls.name}</h2>
          <div style={{ fontSize: 14, color: "#6b7280" }}>{cls.provider}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#2563eb" }}>${cls.price}</div>
          <div style={{ fontSize: 12, color: "#9ca3af" }}>per class</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, margin: "12px 0", flexWrap: "wrap" }}>
        <Badge category={cls.category} />
        <span style={{ background: "#f3f4f6", color: "#374151", fontSize: 11, padding: "2px 8px", borderRadius: 20 }}>Ages {cls.age}</span>
        <span style={{ background: "#f3f4f6", color: "#374151", fontSize: 11, padding: "2px 8px", borderRadius: 20 }}>📍 {cls.location}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 16 }}>
        <StarRating rating={cls.rating} />
        <span style={{ fontSize: 13, color: "#6b7280" }}>({cls.reviews} reviews)</span>
      </div>
      <p style={{ color: "#374151", lineHeight: 1.7, fontSize: 15, margin: "0 0 20px" }}>{cls.description}</p>
      <div style={{ border: "1px solid #e5e7eb", borderRadius: 12, padding: "14px 16px", marginBottom: 20 }}>
        <div style={{ fontWeight: 600, fontSize: 14, color: "#111827", marginBottom: 8 }}>Instructor</div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#dbeafe", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>👤</div>
          <span style={{ fontSize: 14, color: "#374151" }}>{cls.instructor}</span>
        </div>
      </div>
      <div style={{ border: "1px solid #e5e7eb", borderRadius: 12, padding: "14px 16px", marginBottom: 24 }}>
        <div style={{ fontWeight: 600, fontSize: 14, color: "#111827", marginBottom: 10 }}>Available schedules</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {cls.schedule.map(s => (
            <span key={s} style={{ background: "#eff6ff", color: "#2563eb", fontSize: 13, padding: "4px 12px", borderRadius: 8 }}>{s}</span>
          ))}
        </div>
      </div>
      {cls.spots <= 4 && <div style={{ color: "#dc2626", fontSize: 13, fontWeight: 500, marginBottom: 12 }}>🔥 Only {cls.spots} spots remaining!</div>}
      <button onClick={() => onBook(cls)} style={{
        width: "100%", padding: "14px", background: "#2563eb", color: "#fff",
        border: "none", borderRadius: 12, fontSize: 16, fontWeight: 600, cursor: "pointer"
      }}>Book Now</button>
    </div>
  );
}

function BookingFlow({ cls,  onBack,  onConfirm,}: {  cls: Class;  onBack: () => void;  onConfirm: (booking: Booking) => void;}) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ childName: "", childAge: "", slot: cls.schedule[0], parentName: "", email: "" });

  const update = (k: keyof typeof form, v: string) => setForm(f => ({ ...f, [k]: v }));

  if (step === 2) {
    return (
      <div style={{ padding: "0 0 2rem" }}>
        <button onClick={() => setStep(1)} style={{ background: "none", border: "none", cursor: "pointer", color: "#2563eb", fontSize: 14, padding: "0 0 16px" }}>← Back</button>
        <h2 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 20px", color: "#111827" }}>Confirm your booking</h2>
        <div style={{ border: "1px solid #e5e7eb", borderRadius: 12, padding: "16px", marginBottom: 20 }}>
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 12, color: "#111827" }}>Booking summary</div>
          {[["Class", cls.name], ["Provider", cls.provider], ["Child", form.childName], ["Age", form.childAge], ["Schedule", form.slot], ["Parent", form.parentName], ["Email", form.email]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #f3f4f6", fontSize: 14 }}>
              <span style={{ color: "#6b7280" }}>{k}</span>
              <span style={{ fontWeight: 500, color: "#111827" }}>{v}</span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0 0", fontSize: 16 }}>
            <span style={{ fontWeight: 600, color: "#111827" }}>Total</span>
            <span style={{ fontWeight: 700, color: "#2563eb" }}>${cls.price}.00</span>
          </div>
        </div>
        <button
          onClick={() =>
            onConfirm({
              cls,
              slot: form.slot,
              childName: form.childName,
              childAge: form.childAge,
              parentName: form.parentName,
              email: form.email,
            })
          }
          style={{
            width: "100%",
            padding: 14,
            background: "#16a34a",
            color: "#fff",
            border: "none",
            borderRadius: 12,
            fontSize: 16,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Confirm & Pay ${cls.price}
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "0 0 2rem" }}>
      <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", color: "#2563eb", fontSize: 14, padding: "0 0 16px" }}>← Back to class</button>
      <h2 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 4px", color: "#111827" }}>Book {cls.name}</h2>
      <p style={{ fontSize: 14, color: "#6b7280", margin: "0 0 24px" }}>${cls.price} per class · {cls.provider}</p>

      <div style={{ marginBottom: 16 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>Child's name</label>
        <input value={form.childName} onChange={e => update("childName", e.target.value)} placeholder="e.g. Emma" style={{ width: "100%", padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: 10, fontSize: 15, boxSizing: "border-box" }} />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>Child's age</label>
        <input value={form.childAge} onChange={e => update("childAge", e.target.value)} placeholder="e.g. 7" style={{ width: "100%", padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: 10, fontSize: 15, boxSizing: "border-box" }} />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>Select schedule</label>
        <select value={form.slot} onChange={e => update("slot", e.target.value)} style={{ width: "100%", padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: 10, fontSize: 15 }}>
          {cls.schedule.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div style={{ borderTop: "1px solid #f3f4f6", paddingTop: 16, marginBottom: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 12 }}>Parent / guardian info</div>
        <div style={{ marginBottom: 12 }}>
          <label style={{ fontSize: 13, color: "#374151", display: "block", marginBottom: 6 }}>Full name</label>
          <input value={form.parentName} onChange={e => update("parentName", e.target.value)} placeholder="Your name" style={{ width: "100%", padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: 10, fontSize: 15, boxSizing: "border-box" }} />
        </div>
        <div>
          <label style={{ fontSize: 13, color: "#374151", display: "block", marginBottom: 6 }}>Email</label>
          <input value={form.email} onChange={e => update("email", e.target.value)} placeholder="email@example.com" type="email" style={{ width: "100%", padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: 10, fontSize: 15, boxSizing: "border-box" }} />
        </div>
      </div>
      <button onClick={() => setStep(2)} disabled={!form.childName || !form.childAge || !form.parentName || !form.email}
        style={{ width: "100%", padding: 14, background: form.childName && form.childAge && form.parentName && form.email ? "#2563eb" : "#d1d5db", color: "#fff", border: "none", borderRadius: 12, fontSize: 16, fontWeight: 600, cursor: form.childName && form.childAge && form.parentName && form.email ? "pointer" : "default" }}>
        Continue to Review
      </button>
    </div>
  );
}

function Schedule({ bookings }: { bookings: Booking[] }) {
  if (bookings.length === 0) return (
    <div style={{ textAlign: "center", padding: "3rem 1rem", color: "#9ca3af" }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>📅</div>
      <div style={{ fontWeight: 600, color: "#374151", marginBottom: 4 }}>No classes booked yet</div>
      <div style={{ fontSize: 14 }}>Browse classes and book your first activity!</div>
    </div>
  );
  return (
    <div>
      <h3 style={{ fontSize: 18, fontWeight: 700, color: "#111827", margin: "0 0 16px" }}>Upcoming classes</h3>
      {bookings.map((b: Booking, i: number) => (
        <div key={i} style={{ border: "1px solid #e5e7eb", borderRadius: 12, padding: "14px 16px", marginBottom: 12, display: "flex", gap: 14, alignItems: "center" }}>
          <div style={{ background: COLORS[b.cls.category], borderRadius: 10, width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>
            {b.cls.category === "Sports" ? "⚽" : b.cls.category === "Arts" ? "🎨" : b.cls.category === "Music" ? "🎹" : b.cls.category === "Dance" ? "💃" : b.cls.category === "Coding" ? "💻" : "🌍"}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 15, color: "#111827" }}>{b.cls.name}</div>
            <div style={{ fontSize: 13, color: "#6b7280" }}>{b.cls.provider} · {b.slot}</div>
            <div style={{ fontSize: 13, color: "#6b7280" }}>Child: {b.childName}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontWeight: 700, color: "#2563eb" }}>${b.cls.price}</div>
            <span style={{ fontSize: 11, background: "#dcfce7", color: "#166534", padding: "2px 8px", borderRadius: 20 }}>Confirmed</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("browse");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Class | null>(null);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [pendingBooking, setPendingBooking] = useState<Booking | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);;
  const [confirmed, setConfirmed] = useState(false);

  const filtered = CLASSES.filter(c =>
    (category === "All" || c.category === category) &&
    (c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.provider.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase()))
  );

  const handleConfirm = (bookingData: Booking) => {
    setBookings(prev => [...prev, bookingData]);
    setConfirmed(true);
    setPendingBooking(bookingData);
  };

  if (confirmed && pendingBooking) {
    return (
      <div style={{ maxWidth: 480, margin: "0 auto", padding: "2rem 1rem", textAlign: "center" }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: "#111827", margin: "0 0 8px" }}>You're all booked!</h2>
        <p style={{ color: "#6b7280", marginBottom: 24 }}>
          {pendingBooking.childName} is registered for <strong>{pendingBooking.cls.name}</strong> on <strong>{pendingBooking.slot}</strong>.
        </p>
        <div style={{ border: "1px solid #e5e7eb", borderRadius: 12, padding: "14px", marginBottom: 24, textAlign: "left" }}>
          <div style={{ fontSize: 14, color: "#6b7280", marginBottom: 4 }}>Confirmation sent to</div>
          <div style={{ fontWeight: 600, color: "#111827" }}>{pendingBooking.email}</div>
        </div>
        <button onClick={() => { setConfirmed(false); setPendingBooking(null); setBooking(null); setSelected(null); setTab("schedule"); }}
          style={{ padding: "12px 24px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 600, cursor: "pointer", marginRight: 8 }}>
          View my schedule
        </button>
        <button onClick={() => { setConfirmed(false); setPendingBooking(null); setBooking(null); setSelected(null); setTab("browse"); }}
          style={{ padding: "12px 24px", background: "#f3f4f6", color: "#374151", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 600, cursor: "pointer" }}>
          Browse more
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 480, margin: "0 auto", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ padding: "20px 16px 0" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#111827" }}>KidPass 🎒</h1>
            <div style={{ fontSize: 13, color: "#6b7280" }}>Find classes for your kids</div>
          </div>
          {bookings.length > 0 && (
            <div style={{ background: "#2563eb", color: "#fff", borderRadius: "50%", width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>{bookings.length}</div>
          )}
        </div>

        <div style={{ display: "flex", gap: 4, marginBottom: 16, borderBottom: "1px solid #e5e7eb" }}>
          {["browse", "schedule"].map(t => (
            <button key={t} onClick={() => { setTab(t); setSelected(null); setBooking(null); }} style={{
              background: "none", border: "none", padding: "8px 16px", cursor: "pointer",
              fontSize: 14, fontWeight: tab === t ? 600 : 400,
              color: tab === t ? "#2563eb" : "#6b7280",
              borderBottom: tab === t ? "2px solid #2563eb" : "2px solid transparent",
              marginBottom: -1
            }}>
              {t === "browse" ? "Discover" : `My Schedule${bookings.length ? ` (${bookings.length})` : ""}`}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "0 16px 80px" }}>
        {tab === "schedule" && <Schedule bookings={bookings} />}

        {tab === "browse" && booking && (
          <BookingFlow
            cls={booking.cls}
            onBack={() => setBooking(null)}
            onConfirm={() => handleConfirm({ ...booking, childName: booking.childName || "Child" })}
          />
        )}

        {tab === "browse" && booking === null && selected && (
          <ClassDetail
            cls={selected}
            onBack={() => setSelected(null)}
            onBook={(cls) => setBooking({ cls, slot: cls.schedule[0], childName: "", email: "" })}
          />
        )}

        {tab === "browse" && booking === null && selected === null && (
          <>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search classes, sports, arts..."
              style={{ width: "100%", padding: "11px 14px", border: "1px solid #d1d5db", borderRadius: 12, fontSize: 15, marginBottom: 14, boxSizing: "border-box" }}
            />
            <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 10, marginBottom: 16, scrollbarWidth: "none" }}>
              {CATEGORIES.map(c => (
                <button key={c} onClick={() => setCategory(c)} style={{
                  padding: "6px 14px", borderRadius: 20, border: "1px solid",
                  borderColor: category === c ? "#2563eb" : "#e5e7eb",
                  background: category === c ? "#2563eb" : "#fff",
                  color: category === c ? "#fff" : "#374151",
                  fontSize: 13, fontWeight: 500, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0
                }}>{c}</button>
              ))}
            </div>
            <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 12 }}>{filtered.length} classes near Georgetown, TX</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {filtered.map(cls => <ClassCard key={cls.id} cls={cls} onClick={setSelected} />)}
            </div>
            {filtered.length === 0 && (
              <div style={{ textAlign: "center", padding: "3rem 1rem", color: "#9ca3af" }}>
                <div style={{ fontSize: 40 }}>🔍</div>
                <div style={{ marginTop: 8 }}>No classes found. Try a different search.</div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}