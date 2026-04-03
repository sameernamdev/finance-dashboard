import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function RoleSwitcher() {
  const { role, setRole } = useContext(AppContext);

  return (
    <div className="role-switch">
      <button
        className={role === "viewer" ? "active" : ""}
        onClick={() => setRole("viewer")}
      >
        Viewer
      </button>

      <button
        className={role === "admin" ? "active" : ""}
        onClick={() => setRole("admin")}
      >
        Admin
      </button>
    </div>
  );
}