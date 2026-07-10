import { Sidebar } from "./components/Sidebar";
import "./App.css";
import { MainRouter } from "./routers/router";
import { BrowserRouter } from "react-router";
import { useState } from "react";
import { ThemeProvider } from "./contexts/ThemeContext/ThemeProvider";
import { NotificationProvider } from "./contexts/NotificationContext/NotificationProvider";

import SimpleSnackbar from "./components/Snackbar";

function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);

  const toggleSidebar = () => {
    setIsSidebarCollapsed((prevState) => !prevState);
  };

  return (
    <NotificationProvider>
      <ThemeProvider>
        <BrowserRouter>
          <div className="appContainer">
            <Sidebar
              onClick={toggleSidebar}
              isSidebarCollapsed={isSidebarCollapsed}
            />
            <main>
              <MainRouter />
              <SimpleSnackbar />
            </main>
          </div>
        </BrowserRouter>
      </ThemeProvider>
    </NotificationProvider>
  );
}

export default App;
