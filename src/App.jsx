import { useState, useEffect } from "react";

// Data & constants
import { MOCK_CASES } from "./data/constants";

// Styles
import { S } from "./styles";

// Components
import LoginScreen from "./components/LoginScreen";
import Sidebar from "./components/Sidebar";
import KpiCards from "./components/KpiCards";
import PipelineBar from "./components/PipelineBar";
import CaseTable from "./components/CaseTable";
import CaseDetail from "./components/CaseDetail";
import NewRFPForm from "./components/NewRFPForm";
import Analytics from "./components/Analytics";
import Notifications from "./components/Notifications";
import Profile from "./components/Profile";
import Icon from "./components/Icon";

const VIEW_LABELS = {
  dashboard: "Dashboard",
  cases: "RFP Cases",
  analytics: "Analytics",
  notifications: "Notifications",
  profile: "My Profile",
};

export default function App() {
  const [authRole, setAuthRole] = useState(null);
  const [authUser, setAuthUser] = useState(null);
  const [view, setView] = useState("dashboard");
  const [cases, setCases] = useState(MOCK_CASES);
  const [selectedCase, setSelectedCase] = useState(null);
  const [showNewRFP, setShowNewRFP] = useState(false);
  const [notifCount] = useState(2);

  // Load Google Font
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  if (!authRole) {
    return (
      <LoginScreen
        onLogin={(role, user) => {
          setAuthRole(role);
          setAuthUser(user);
        }}
      />
    );
  }

  const brokerCases =
    authRole === "broker" ? cases.filter((c) => c.broker === authUser.name) : cases;

  const handleStatusChange = (id, newStatus) => {
    setCases((prev) => prev.map((c) => (c.id === id ? { ...c, status: newStatus } : c)));
    if (selectedCase?.id === id) setSelectedCase((prev) => ({ ...prev, status: newStatus }));
  };

  const handleAddCase = (newCase) => setCases((prev) => [newCase, ...prev]);

  return (
    <div style={S.app}>
      {/* Sidebar */}
      <Sidebar
        view={view}
        setView={setView}
        authRole={authRole}
        authUser={authUser}
        notifCount={notifCount}
        onSignOut={() => { setAuthRole(null); setAuthUser(null); }}
      />

      {/* Main area */}
      <div style={S.main}>
        {/* Topbar */}
        <div style={S.topbar}>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", fontFamily: "'Crimson Pro', Georgia, serif", textTransform: "capitalize" }}>
            {VIEW_LABELS[view] || view}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {authRole === "broker" && (view === "dashboard" || view === "cases") && (
              <button onClick={() => setShowNewRFP(true)} style={{ ...S.btn, ...S.btnPrimary }}>
                <Icon name="plus" size={15} /> New RFP
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        <div style={S.content}>
          {view === "dashboard" && (
            <div>
              <div style={S.sectionTitle}>Welcome back, {authUser.name.split(" ")[0]}</div>
              <div style={S.sectionSub}>Here's your book of business at a glance.</div>
              <KpiCards cases={brokerCases} />
              <PipelineBar cases={brokerCases} />
              <CaseTable cases={brokerCases} onSelect={setSelectedCase} role={authRole} />
            </div>
          )}

          {view === "cases" && (
            <div>
              <div style={S.sectionTitle}>All RFP Cases</div>
              <div style={S.sectionSub}>{brokerCases.length} total cases in your book of business</div>
              <CaseTable cases={brokerCases} onSelect={setSelectedCase} role={authRole} />
            </div>
          )}

          {view === "analytics" && <Analytics cases={brokerCases} />}
          {view === "notifications" && <Notifications />}
          {view === "profile" && <Profile user={authUser} role={authRole} />}
        </div>
      </div>

      {/* Modals */}
      {selectedCase && (
        <CaseDetail
          c={selectedCase}
          onClose={() => setSelectedCase(null)}
          role={authRole}
          onStatusChange={handleStatusChange}
        />
      )}
      {showNewRFP && (
        <NewRFPForm
          onClose={() => setShowNewRFP(false)}
          onSubmit={handleAddCase}
          user={authUser}
        />
      )}
    </div>
  );
}
