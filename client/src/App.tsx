import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./pages/Dashboard";
import "./App.css";

function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);

  const toggleSidebar = () => {
    setIsSidebarCollapsed((prevState) => !prevState);
  };

  return (
    <main className="appContainer">
      <Sidebar
        onClick={toggleSidebar}
        isSidebarCollapsed={isSidebarCollapsed}
      />
      <Dashboard />
    </main>
  );
}

export default App;
