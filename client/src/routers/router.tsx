import { Route, Routes } from "react-router";
import { Overview } from "../pages/Overview";
import { Agents } from "../pages/Agents";
import { Reports } from "../pages/Reports";
import { Tickets } from "../pages/Tickets";

export const MainRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Overview />} />
      <Route path="/agents" element={<Agents />} />
      <Route path="/tickets" element={<Tickets />} />
      <Route path="/reports" element={<Reports />} />
    </Routes>
  );
};
