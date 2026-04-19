import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import LeadsList from "./pages/leads-list";
import LeadDetails from "./pages/lead-details";
import AddEditLead from "./modals/add-edit-lead";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/leads"/>}/>
        <Route path="/leads" element={<LeadsList/>}  />
        <Route path="/leads/:id" element={<LeadDetails/>} />
        <Route path="/leads/:id/edit" element={<AddEditLead/>} />
        <Route path="/leads/add" element={<AddEditLead/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
