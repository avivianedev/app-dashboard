import { useState } from "react";
import { Sidebar } from "./components/Sidebar";

function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);

  const toggleSidebar = () => {
    setIsSidebarCollapsed((prevState) => !prevState);
    console.log("Sidebar collapsed:", isSidebarCollapsed);
  };

  return (
    <>
      <Sidebar
        onClick={toggleSidebar}
        isSidebarCollapsed={isSidebarCollapsed}
      />
    </>
  );
}

export default App;
