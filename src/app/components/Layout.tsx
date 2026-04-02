import { Outlet, useLocation, useNavigate } from "react-router";
import bgImage from "figma:asset/68df69e33ce6ff516eae103b7f893d186baeb58f.png";

const NAV_ITEMS = [
  { path: "/", label: "home" },
  { path: "/journal", label: "history" },
  { path: "/profile", label: "profile" },
];

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <div
      className="relative w-full min-h-screen overflow-hidden"
      style={{ fontFamily: "'Inter', sans-serif", textTransform: "lowercase" }}
    >
      {/* Background image — fixed so it shows on every page */}
      <img
        src={bgImage}
        alt=""
        style={{
          position: "fixed",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
        }}
        aria-hidden="true"
      />
      {/* Subtle dark overlay */}
      <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.28)", zIndex: 1 }} />

      {/* Scrollable page content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ flex: 1, paddingBottom: "80px" }}>
          <Outlet />
        </div>

        {/* Bottom nav — always visible */}
        <nav
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 10,
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            padding: "0 30px 24px",
            height: "80px",
          }}
        >
          {NAV_ITEMS.map(({ path, label }) => (
            <button
              key={path}
              onClick={() => navigate(path)}
              style={{
                background: "none",
                border: "none",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "15px",
                letterSpacing: "-0.05em",
                color: isActive(path) ? "#fbfcf6" : "rgba(251,252,246,0.42)",
                cursor: "pointer",
                padding: "4px 12px",
                textShadow: "0px 4px 4px rgba(0,0,0,0.25)",
              }}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}