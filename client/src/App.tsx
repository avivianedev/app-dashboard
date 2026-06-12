import { useState } from "react";
import { Sidebar } from "./components/Sidebar";

import "./App.css";
import { MainRouter } from "./routers/router";
import { BrowserRouter } from "react-router";

function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);

  const toggleSidebar = () => {
    setIsSidebarCollapsed((prevState) => !prevState);
  };

  return (
    <BrowserRouter>
      <div className="appContainer">
        <Sidebar
          onClick={toggleSidebar}
          isSidebarCollapsed={isSidebarCollapsed}
        />
        <main>
          <MainRouter />
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
