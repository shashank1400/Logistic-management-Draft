import { useState } from 'react';
import Navbar from './Components/NavbarComponent';
import './App.css';

import AdminDashboard from "./pages/AdminDashboard";
import WarehouseDashboard from "./pages/WarehouseDashboard";
import DeliveryDashboard from "./pages/DeliveryDashboard";
import LoginPage from "./pages/LoginPage";

function App() {
  return (
    <>
      <Navbar />
      <LoginPage />
      <AdminDashboard/>
      <WarehouseDashboard/>
     <DeliveryDashboard/> 
     
    </>
  );
}

export default App;