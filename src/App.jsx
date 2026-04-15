import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/auth/Login";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/dashboard/Dashboard";
import Customers from "./pages/customers/Customers";
import ProtectedRoute from "./components/ProtectedRoute";
import CustomerDetails from "./pages/customers/CustomerDetails";
import Leads from "./pages/leads/Leads";
import Sales from "./pages/sales/Sales";
import Tasks from "./pages/tasks/Tasks";
import Reports from "./pages/reports/Reports";
import Notifications from './pages/notifications/Notifications';
import { NotificationProvider } from "./pages/notifications/NotificationContext";
import Settings from "./pages/settings/Settings";
import EditProfile from "./pages/profile/EditProfile";


import './App.css'

function App() {
  
  return (
    <BrowserRouter>
      
      {/* ✅ Wrap ALL routes */}
      <NotificationProvider>

        <Routes>
          <Route path="/" element={<Login />} />

          <Route path="/app" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            <Route index element={<Dashboard />} />
            <Route path="customers" element={<Customers />} />
            <Route path="customers/:id" element={<CustomerDetails />} />
            <Route path="leads" element={<Leads />} />
            <Route path="sales" element={<Sales />} />
            <Route path="tasks" element={<Tasks />} />
            <Route path="reports" element={<Reports />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="settings" element={<Settings />} />
            <Route path="/app/edit-profile" element={<EditProfile />} />
            
            

          </Route>

        </Routes>

      </NotificationProvider>

    </BrowserRouter>
  );
}

export default App;