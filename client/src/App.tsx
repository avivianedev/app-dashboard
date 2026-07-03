import { Sidebar } from "./components/Sidebar";

import "./App.css";
import { MainRouter } from "./routers/router";
import { BrowserRouter } from "react-router";
import { useState } from "react";
import { ThemeProvider } from "./contexts/ThemeProvider";

function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);

  const toggleSidebar = () => {
    setIsSidebarCollapsed((prevState) => !prevState);
  };

  return (
    <ThemeProvider>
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
    </ThemeProvider>
  );
}

export default App;
