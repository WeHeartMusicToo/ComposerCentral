import { useState } from "react";
import { Search, Calendar, Music, Award, Briefcase, Users, BookOpen, Globe, MessageCircle, Star, ChevronRight, MapPin, Clock, DollarSign, ExternalLink, Heart, Eye, Filter, Bell, User, Menu, X } from "lucide-react";

const COLORS = {
  bg: "#0f0f13",
  card: "#1a1a24",
  cardHover: "#22223a",
  accent: "#7c5cfc",
  accentLight: "#9b82fc",
  accentGlow: "rgba(124, 92, 252, 0.15)",
  gold: "#f5c542",
  green: "#34d399",
  red: "#f87171",
  text: "#e4e4ef",
  textMuted: "#8888a4",
  border: "#2a2a3e",
  surface: "#15151f",
};

// Sample data
const scholarships = [
  { id: 1, org: "ASCAP Foundation", name: "Morton Gould Young Composer Awards", amount: "$2,500 - $10,000", deadline: "Feb 1, 2027", level: "Undergrad/Grad", focus: "All Composition" },
  { id: 2, org: "BMI Foundation", name: "Dolly Parton Songwriter Award", amount: "$20,000", deadline: "Apr 15, 2027", level: "Undergrad", focus: "Songwriting" },
  { id: 3, org: "Fromm Foundation", name: "Fromm Music Commission", amount: "$12,000", deadline: "Jun 1, 2027", level: "Open", focus: "Concert Music" },
  { id: 4, org: "NAFME", name: "Music Education Scholarship", amount: "$5,000", deadline: "Mar 15, 2027", level: "Undergrad", focus: "Music Education" },
];

const commissions = [
  { id: 1, org: "American Composers Orchestra", title: "EarShot Call for Scores", type: "Call for Scores", deadline: "May 1, 2027", instrumentation: "Orchestra", award: "$5,000" },
  { id: 2, org: "Alarm Will Sound", title: "Emerging Composer Commission", type: "Commission", deadline: "Jun 15, 2027", instrumentation: "Chamber Ensemble", award: "$8,000" },
  { id: 3, org: "Eighth Blackbird", title: "Creative Lab Residency", type: "Residency", deadline: "Apr 30, 2027", instrumentation: "Sextet", award: "$3,000 + Premiere" },
  { id: 4, org: "Boston Symphony", title: "New Works Initiative", type: "Commission", deadline: "Jul 1, 2027", instrumentation: "Orchestra", award: "$15,000" },
];

const jobs = [
  { id: 1, title: "Assistant Professor of Composition", institution: "Indiana University", type: "Faculty", location: "Bloomington, IN", salary: "$65,000 - $80,000", posted: "3 days ago" },
  { id: 2, title: "Film Scoring Composer", institution: "Netflix Animation", type: "Contract", location: "Remote", salary: "$50,000 - $90,000", posted: "1 week ago" },
  { id: 3, title: "Music Director & Composer", institution: "Trinity Church NYC", type: "Full-time", location: "New York, NY", salary: "$55,000 - $70,000", posted: "5 days ago" },
  { id: 4, title: "Game Audio Composer", institution: "Riot Games", type: "Full-time", location: "Los Angeles, CA", salary: "$85,000 - $120,000", posted: "2 days ago" },
];

const showcaseWorks = [
  { id: 1, title: "Luminous Threads", composer: "Maya Chen", school: "Juilliard", instrumentation: "String Quartet", duration: "8:30", year: 2026, views: 342, likes: 47, featured: true, genre: "Chamber" },
  { id: 2, title: "Fractal Landscapes", composer: "James Okonkwo", school: "Curtis Institute", instrumentation: "Orchestra", duration: "14:20", year: 2026, views: 891, likes: 123, featured: true, genre: "Orchestral" },
  { id: 3, title: "Static // Bloom", composer: "River Kim", school: "Oberlin", instrumentation: "Electronics + Viola", duration: "11:05", year: 2025, views: 215, likes: 38, featured: false, genre: "Electronic" },
  { id: 4, title: "Five Nocturnes", composer: "Sofia Alvarez", school: "Eastman", instrumentation: "Solo Piano", duration: "16:40", year: 2026, views: 567, likes: 89, featured: true, genre: "Solo" },
  { id: 5, title: "Unraveling", composer: "Aiden Patel", school: "NEC", instrumentation: "Wind Ensemble", duration: "9:15", year: 2025, views: 178, likes: 31, featured: false, genre: "Wind" },
  { id: 6, title: "Tidal Memory", composer: "Elise Nakamura", school: "Yale", instrumentation: "Chamber Orchestra", duration: "12:00", year: 2026, views: 445, likes: 72, featured: true, genre: "Orchestral" },
];

const events = [
  { id: 1, title: "NYC New Music Composers Meetup", date: "Apr 18, 2027", location: "Manhattan, NY", type: "Meetup", attendees: 45 },
  { id: 2, title: "Bay Area Composers Collective", date: "Apr 22, 2027", location: "San Francisco, CA", type: "Workshop", attendees: 30 },
  { id: 3, title: "Chicago Composition Forum", date: "May 5, 2027", location: "Chicago, IL", type: "Conference", attendees: 120 },
];

const programs = [
  { id: 1, name: "The Juilliard School", location: "New York, NY", type: "Conservatory", degrees: ["BM", "MM", "DMA"], specializations: ["Orchestral", "Chamber", "Electronic"], nasm: true },
  { id: 2, name: "Curtis Institute of Music", location: "Philadelphia, PA", type: "Conservatory", degrees: ["BM", "MM"], specializations: ["Orchestral", "Chamber"], nasm: true },
  { id: 3, name: "Oberlin Conservatory", location: "Oberlin, OH", type: "Liberal Arts + Conservatory", degrees: ["BM", "Double Degree"], specializations: ["Contemporary", "Electronic", "Chamber"], nasm: true },
  { id: 4, name: "Indiana University Jacobs", location: "Bloomington, IN", type: "University", degrees: ["BM", "MM", "DMA", "PhD"], specializations: ["Orchestral", "Film", "Electronic", "Chamber"], nasm: true },
];

function Badge({ children, color = COLORS.accent }) {
  return (
    <span style={{
      display: "inline-block",
      padding: "2px 10px",
      borderRadius: 999,
      fontSize: 11,
      fontWeight: 600,
      background: color + "22",
      color: color,
      letterSpacing: 0.3,
    }}>{children}</span>
  );
}

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div style={{
      background: COLORS.card,
      borderRadius: 14,
      padding: "20px 24px",
      border: `1px solid ${COLORS.border}`,
      display: "flex",
      alignItems: "center",
      gap: 16,
    }}>
      <div style={{
        width: 48, height: 48, borderRadius: 12,
        background: color + "18",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <Icon size={22} color={color} />
      </div>
      <div>
        <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.text }}>{value}</div>
        <div style={{ fontSize: 13, color: COLORS.textMuted }}>{label}</div>
      </div>
    </div>
  );
}

function NavItem({ icon: Icon, label, active, onClick, badge }) {
  return (
    <button onClick={onClick} style={{
      display: "flex", alignItems: "center", gap: 12,
      padding: "10px 16px", borderRadius: 10, width: "100%",
      background: active ? COLORS.accentGlow : "transparent",
      border: active ? `1px solid ${COLORS.accent}44` : "1px solid transparent",
      color: active ? COLORS.accentLight : COLORS.textMuted,
      cursor: "pointer", fontSize: 14, fontWeight: active ? 600 : 400,
      transition: "all 0.2s",
      position: "relative",
    }}>
      <Icon size={18} />
      <span>{label}</span>
      {badge && (
        <span style={{
          marginLeft: "auto", background: COLORS.accent, color: "#fff",
          fontSize: 11, fontWeight: 700, borderRadius: 99, padding: "1px 8px",
        }}>{badge}</span>
      )}
    </button>
  );
}

function ScholarshipsPage() {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.text, margin: 0 }}>Scholarships & Grants</h2>
          <p style={{ color: COLORS.textMuted, fontSize: 14, margin: "4px 0 0" }}>Composition-specific financial aid across US institutions</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button style={{ padding: "8px 16px", borderRadius: 8, background: COLORS.card, border: `1px solid ${COLORS.border}`, color: COLORS.textMuted, cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
            <Filter size={14} /> Filters
          </button>
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        {["All", "Undergrad", "Graduate", "DMA", "Open"].map((f, i) => (
          <button key={f} style={{
            padding: "6px 16px", borderRadius: 99, fontSize: 13, cursor: "pointer",
            background: i === 0 ? COLORS.accent : "transparent",
            color: i === 0 ? "#fff" : COLORS.textMuted,
            border: i === 0 ? "none" : `1px solid ${COLORS.border}`,
          }}>{f}</button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {scholarships.map(s => (
          <div key={s.id} style={{
            background: COLORS.card, borderRadius: 14, padding: "20px 24px",
            border: `1px solid ${COLORS.border}`, cursor: "pointer",
            transition: "all 0.2s",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: 11, color: COLORS.accent, fontWeight: 600, marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>{s.org}</div>
                <div style={{ fontSize: 17, fontWeight: 600, color: COLORS.text }}>{s.name}</div>
                <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
                  <Badge color={COLORS.green}>{s.level}</Badge>
                  <Badge>{s.focus}</Badge>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.gold }}>{s.amount}</div>
                <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4, display: "flex", alignItems: "center", gap: 4, justifyContent: "flex-end" }}>
                  <Clock size={12} /> {s.deadline}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CommissionsPage() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.text, margin: 0 }}>Commissions & Calls for Scores</h2>
        <p style={{ color: COLORS.textMuted, fontSize: 14, margin: "4px 0 0" }}>Open opportunities for new compositions</p>
      </div>
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        {["All", "Commissions", "Calls for Scores", "Competitions", "Residencies"].map((f, i) => (
          <button key={f} style={{
            padding: "6px 16px", borderRadius: 99, fontSize: 13, cursor: "pointer",
            background: i === 0 ? COLORS.accent : "transparent",
            color: i === 0 ? "#fff" : COLORS.textMuted,
            border: i === 0 ? "none" : `1px solid ${COLORS.border}`,
          }}>{f}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {commissions.map(c => (
          <div key={c.id} style={{
            background: COLORS.card, borderRadius: 14, padding: "20px 24px",
            border: `1px solid ${COLORS.border}`, cursor: "pointer",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <Badge color={c.type === "Commission" ? COLORS.gold : c.type === "Residency" ? COLORS.green : COLORS.accentLight}>{c.type}</Badge>
              <span style={{ fontSize: 12, color: COLORS.textMuted, display: "flex", alignItems: "center", gap: 4 }}><Clock size={12} /> {c.deadline}</span>
            </div>
            <div style={{ fontSize: 16, fontWeight: 600, color: COLORS.text, marginBottom: 4 }}>{c.title}</div>
            <div style={{ fontSize: 13, color: COLORS.accent, marginBottom: 10 }}>{c.org}</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 13, color: COLORS.textMuted }}>{c.instrumentation}</span>
              <span style={{ fontSize: 15, fontWeight: 700, color: COLORS.gold }}>{c.award}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function JobsPage() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.text, margin: 0 }}>Composition Jobs</h2>
        <p style={{ color: COLORS.textMuted, fontSize: 14, margin: "4px 0 0" }}>Teaching, scoring, arranging, and more</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {jobs.map(j => (
          <div key={j.id} style={{
            background: COLORS.card, borderRadius: 14, padding: "20px 24px",
            border: `1px solid ${COLORS.border}`, cursor: "pointer",
            display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            <div>
              <div style={{ fontSize: 17, fontWeight: 600, color: COLORS.text }}>{j.title}</div>
              <div style={{ fontSize: 14, color: COLORS.accent, marginTop: 2 }}>{j.institution}</div>
              <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                <Badge>{j.type}</Badge>
                <span style={{ fontSize: 13, color: COLORS.textMuted, display: "flex", alignItems: "center", gap: 4 }}>
                  <MapPin size={12} /> {j.location}
                </span>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: COLORS.green }}>{j.salary}</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4 }}>{j.posted}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ShowcasePage() {
  const [view, setView] = useState("grid");
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.text, margin: 0 }}>Composition Showcase</h2>
          <p style={{ color: COLORS.textMuted, fontSize: 14, margin: "4px 0 0" }}>Discover original works by composition students</p>
        </div>
        <button style={{
          padding: "8px 20px", borderRadius: 8, background: COLORS.accent, border: "none",
          color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 600,
        }}>+ Submit Your Work</button>
      </div>
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        {["All", "Featured", "Orchestral", "Chamber", "Solo", "Electronic", "Wind", "Choral"].map((f, i) => (
          <button key={f} style={{
            padding: "6px 16px", borderRadius: 99, fontSize: 13, cursor: "pointer",
            background: i === 0 ? COLORS.accent : "transparent",
            color: i === 0 ? "#fff" : COLORS.textMuted,
            border: i === 0 ? "none" : `1px solid ${COLORS.border}`,
          }}>{f}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
        {showcaseWorks.map(w => (
          <div key={w.id} style={{
            background: COLORS.card, borderRadius: 14, padding: 0,
            border: `1px solid ${COLORS.border}`, cursor: "pointer",
            overflow: "hidden", transition: "all 0.2s",
          }}>
            {/* Score preview placeholder */}
            <div style={{
              height: 140, background: `linear-gradient(135deg, ${COLORS.accent}22, ${COLORS.surface})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              position: "relative",
            }}>
              <Music size={40} color={COLORS.accent} style={{ opacity: 0.4 }} />
              {w.featured && (
                <div style={{
                  position: "absolute", top: 10, right: 10,
                  background: COLORS.gold + "22", color: COLORS.gold,
                  padding: "3px 10px", borderRadius: 99, fontSize: 11, fontWeight: 700,
                  display: "flex", alignItems: "center", gap: 4,
                }}>
                  <Star size={11} fill={COLORS.gold} /> Featured
                </div>
              )}
              {/* Play button overlay */}
              <div style={{
                position: "absolute", bottom: 10, right: 10,
                width: 36, height: 36, borderRadius: "50%",
                background: COLORS.accent, display: "flex",
                alignItems: "center", justifyContent: "center",
                boxShadow: `0 4px 15px ${COLORS.accent}44`,
              }}>
                <span style={{ color: "#fff", fontSize: 14, marginLeft: 2 }}>&#9654;</span>
              </div>
            </div>
            <div style={{ padding: "16px 18px" }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: COLORS.text, marginBottom: 2 }}>{w.title}</div>
              <div style={{ fontSize: 13, color: COLORS.accent }}>{w.composer}</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>{w.school}</div>
              <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
                <Badge>{w.instrumentation}</Badge>
                <span style={{ fontSize: 12, color: COLORS.textMuted }}>{w.duration}</span>
              </div>
              <div style={{
                display: "flex", justifyContent: "space-between", marginTop: 12,
                paddingTop: 12, borderTop: `1px solid ${COLORS.border}`,
              }}>
                <span style={{ fontSize: 12, color: COLORS.textMuted, display: "flex", alignItems: "center", gap: 4 }}>
                  <Eye size={12} /> {w.views}
                </span>
                <span style={{ fontSize: 12, color: COLORS.red, display: "flex", alignItems: "center", gap: 4 }}>
                  <Heart size={12} /> {w.likes}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProgramsPage() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.text, margin: 0 }}>Program Finder</h2>
        <p style={{ color: COLORS.textMuted, fontSize: 14, margin: "4px 0 0" }}>US composition programs at conservatories and universities</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {programs.map(p => (
          <div key={p.id} style={{
            background: COLORS.card, borderRadius: 14, padding: "20px 24px",
            border: `1px solid ${COLORS.border}`, cursor: "pointer",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: 17, fontWeight: 600, color: COLORS.text }}>{p.name}</div>
                <div style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 2, display: "flex", alignItems: "center", gap: 4 }}>
                  <MapPin size={12} /> {p.location}
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
                  {p.degrees.map(d => <Badge key={d} color={COLORS.accentLight}>{d}</Badge>)}
                  <Badge color={COLORS.green}>{p.type}</Badge>
                </div>
                <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
                  {p.specializations.map(s => (
                    <span key={s} style={{ fontSize: 12, color: COLORS.textMuted, background: COLORS.surface, padding: "2px 8px", borderRadius: 6 }}>{s}</span>
                  ))}
                </div>
              </div>
              {p.nasm && (
                <div style={{ fontSize: 11, color: COLORS.green, fontWeight: 700, background: COLORS.green + "15", padding: "4px 10px", borderRadius: 6 }}>
                  NASM Accredited
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EventsPage() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.text, margin: 0 }}>Events & Meetups</h2>
        <p style={{ color: COLORS.textMuted, fontSize: 14, margin: "4px 0 0" }}>Composition meetups, workshops, and conferences</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {events.map(e => (
          <div key={e.id} style={{
            background: COLORS.card, borderRadius: 14, padding: "20px 24px",
            border: `1px solid ${COLORS.border}`, cursor: "pointer",
            display: "flex", alignItems: "center", gap: 20,
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 12, background: COLORS.accentGlow,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              border: `1px solid ${COLORS.accent}33`,
            }}>
              <div style={{ fontSize: 11, color: COLORS.accent, fontWeight: 700 }}>{e.date.split(",")[0].split(" ")[0]}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.text }}>{e.date.split(" ")[1].replace(",", "")}</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16, fontWeight: 600, color: COLORS.text }}>{e.title}</div>
              <div style={{ display: "flex", gap: 12, marginTop: 6 }}>
                <Badge color={e.type === "Workshop" ? COLORS.gold : e.type === "Conference" ? COLORS.green : COLORS.accentLight}>{e.type}</Badge>
                <span style={{ fontSize: 13, color: COLORS.textMuted, display: "flex", alignItems: "center", gap: 4 }}>
                  <MapPin size={12} /> {e.location}
                </span>
                <span style={{ fontSize: 13, color: COLORS.textMuted, display: "flex", alignItems: "center", gap: 4 }}>
                  <Users size={12} /> {e.attendees} attending
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HomePage({ setPage }) {
  return (
    <div>
      {/* Hero */}
      <div style={{
        background: `linear-gradient(135deg, ${COLORS.accent}15, ${COLORS.card})`,
        borderRadius: 18, padding: "40px 36px", marginBottom: 28,
        border: `1px solid ${COLORS.accent}22`,
      }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, color: COLORS.text, margin: 0, lineHeight: 1.2 }}>
          Everything a composition<br />major needs. One place.
        </h1>
        <p style={{ color: COLORS.textMuted, fontSize: 16, marginTop: 12, maxWidth: 520, lineHeight: 1.5 }}>
          Scholarships, commissions, jobs, events, programs, and a community of composers — all searchable, always updated.
        </p>
        <div style={{ display: "flex", gap: 8, marginTop: 20, maxWidth: 500, background: COLORS.surface, borderRadius: 12, padding: 4, border: `1px solid ${COLORS.border}` }}>
          <div style={{ display: "flex", alignItems: "center", padding: "0 12px" }}>
            <Search size={18} color={COLORS.textMuted} />
          </div>
          <input
            placeholder="Search scholarships, commissions, programs..."
            style={{
              flex: 1, background: "transparent", border: "none",
              color: COLORS.text, fontSize: 14, padding: "12px 0",
              outline: "none",
            }}
          />
          <button style={{
            padding: "8px 20px", borderRadius: 8, background: COLORS.accent,
            color: "#fff", border: "none", cursor: "pointer", fontWeight: 600, fontSize: 13,
          }}>Search</button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 14, marginBottom: 28 }}>
        <StatCard icon={Award} label="Scholarships" value="156" color={COLORS.gold} />
        <StatCard icon={Music} label="Commissions" value="89" color={COLORS.accent} />
        <StatCard icon={Briefcase} label="Jobs" value="234" color={COLORS.green} />
        <StatCard icon={Globe} label="Programs" value="312" color={COLORS.accentLight} />
      </div>

      {/* Recent sections */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Latest Commissions */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 style={{ fontSize: 17, fontWeight: 700, color: COLORS.text, margin: 0 }}>Latest Commissions</h3>
            <button onClick={() => setPage("commissions")} style={{ fontSize: 13, color: COLORS.accent, background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
              View all <ChevronRight size={14} />
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {commissions.slice(0, 3).map(c => (
              <div key={c.id} style={{
                background: COLORS.card, borderRadius: 12, padding: "14px 18px",
                border: `1px solid ${COLORS.border}`, cursor: "pointer",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.text }}>{c.title}</div>
                    <div style={{ fontSize: 12, color: COLORS.accent }}>{c.org}</div>
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.gold }}>{c.award}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Showcase */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 style={{ fontSize: 17, fontWeight: 700, color: COLORS.text, margin: 0 }}>Featured Compositions</h3>
            <button onClick={() => setPage("showcase")} style={{ fontSize: 13, color: COLORS.accent, background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
              View all <ChevronRight size={14} />
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {showcaseWorks.filter(w => w.featured).slice(0, 3).map(w => (
              <div key={w.id} style={{
                background: COLORS.card, borderRadius: 12, padding: "14px 18px",
                border: `1px solid ${COLORS.border}`, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 14,
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 8, background: COLORS.accentGlow,
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}>
                  <Music size={18} color={COLORS.accent} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.text }}>{w.title}</div>
                  <div style={{ fontSize: 12, color: COLORS.textMuted }}>{w.composer} — {w.school}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }}>
                  <Heart size={12} color={COLORS.red} />
                  <span style={{ fontSize: 12, color: COLORS.textMuted }}>{w.likes}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      <div style={{ marginTop: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 style={{ fontSize: 17, fontWeight: 700, color: COLORS.text, margin: 0 }}>Upcoming Events</h3>
          <button onClick={() => setPage("events")} style={{ fontSize: 13, color: COLORS.accent, background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
            View all <ChevronRight size={14} />
          </button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          {events.map(e => (
            <div key={e.id} style={{
              background: COLORS.card, borderRadius: 12, padding: "16px 18px",
              border: `1px solid ${COLORS.border}`, cursor: "pointer",
            }}>
              <Badge color={e.type === "Workshop" ? COLORS.gold : e.type === "Conference" ? COLORS.green : COLORS.accentLight}>{e.type}</Badge>
              <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.text, marginTop: 8 }}>{e.title}</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4 }}>{e.date} — {e.location}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ComposerCentral() {
  const [page, setPage] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const pages = {
    home: <HomePage setPage={setPage} />,
    scholarships: <ScholarshipsPage />,
    commissions: <CommissionsPage />,
    jobs: <JobsPage />,
    showcase: <ShowcasePage />,
    programs: <ProgramsPage />,
    events: <EventsPage />,
  };

  const navItems = [
    { id: "home", label: "Dashboard", icon: Globe },
    { id: "scholarships", label: "Scholarships", icon: Award, badge: "156" },
    { id: "commissions", label: "Commissions", icon: Music, badge: "89" },
    { id: "jobs", label: "Jobs", icon: Briefcase, badge: "234" },
    { id: "showcase", label: "Showcase", icon: Star },
    { id: "programs", label: "Programs", icon: BookOpen },
    { id: "events", label: "Events", icon: Calendar },
    { id: "resources", label: "Resources", icon: BookOpen },
    { id: "discord", label: "Discord", icon: MessageCircle },
  ];

  return (
    <div style={{
      display: "flex", minHeight: "100vh", fontFamily: "'Inter', -apple-system, sans-serif",
      background: COLORS.bg, color: COLORS.text,
    }}>
      {/* Sidebar */}
      <div style={{
        width: 240, background: COLORS.surface, borderRight: `1px solid ${COLORS.border}`,
        padding: "20px 12px", display: "flex", flexDirection: "column", flexShrink: 0,
      }}>
        {/* Logo */}
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "8px 12px", marginBottom: 28,
        }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentLight})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: `0 4px 15px ${COLORS.accent}33`,
          }}>
            <Music size={18} color="#fff" />
          </div>
          <span style={{ fontSize: 17, fontWeight: 800, color: COLORS.text, letterSpacing: -0.5 }}>
            Composer<span style={{ color: COLORS.accent }}>Central</span>
          </span>
        </div>

        {/* Nav */}
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {navItems.map(item => (
            <NavItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              badge={item.badge}
              active={page === item.id}
              onClick={() => setPage(item.id)}
            />
          ))}
        </div>

        {/* Bottom section */}
        <div style={{ marginTop: "auto", padding: "16px 12px", borderTop: `1px solid ${COLORS.border}` }}>
          <div style={{
            background: COLORS.accentGlow, borderRadius: 12, padding: "16px",
            border: `1px solid ${COLORS.accent}22`,
          }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.accentLight, marginBottom: 4 }}>Join the community</div>
            <div style={{ fontSize: 12, color: COLORS.textMuted, lineHeight: 1.4 }}>Connect with 2,400+ composition students</div>
            <button style={{
              marginTop: 10, padding: "6px 14px", borderRadius: 8,
              background: COLORS.accent, color: "#fff", border: "none",
              cursor: "pointer", fontSize: 12, fontWeight: 600, width: "100%",
            }}>Join Discord</button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Top bar */}
        <div style={{
          height: 60, borderBottom: `1px solid ${COLORS.border}`,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 28px", background: COLORS.surface,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, maxWidth: 400, background: COLORS.bg, borderRadius: 10, padding: "0 14px", border: `1px solid ${COLORS.border}` }}>
            <Search size={16} color={COLORS.textMuted} />
            <input placeholder="Quick search..." style={{
              background: "transparent", border: "none", color: COLORS.text,
              fontSize: 13, padding: "10px 0", outline: "none", width: "100%",
            }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <button style={{ background: "none", border: "none", cursor: "pointer", color: COLORS.textMuted, position: "relative" }}>
              <Bell size={20} />
              <span style={{ position: "absolute", top: -2, right: -2, width: 8, height: 8, borderRadius: "50%", background: COLORS.red }}></span>
            </button>
            <div style={{
              width: 34, height: 34, borderRadius: "50%",
              background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.gold})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer",
            }}>
              <User size={16} color="#fff" />
            </div>
          </div>
        </div>

        {/* Page content */}
        <div style={{ flex: 1, padding: 28, overflowY: "auto" }}>
          {pages[page] || (
            <div style={{ textAlign: "center", padding: 60, color: COLORS.textMuted }}>
              <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.3 }}>
                {navItems.find(n => n.id === page)?.icon && (() => { const Icon = navItems.find(n => n.id === page).icon; return <Icon size={48} />; })()}
              </div>
              <h2 style={{ fontSize: 20, color: COLORS.text, fontWeight: 600 }}>{navItems.find(n => n.id === page)?.label || "Page"}</h2>
              <p style={{ fontSize: 14 }}>This section is coming soon</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
