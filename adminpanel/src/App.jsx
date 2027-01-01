import React, { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Orders from './pages/Orders/Orders';
import Sidebar from './components/Sidebar/Sidebar';
import Menubar from './components/Menubar/Menubar';
import { ToastContainer } from 'react-toastify';
import AddGrocery from './pages/AddGrocery/AddGrocery';
import ListGrocery from './pages/ListGrocery/ListGrocery';
import Login from './pages/Login/Login';
import { getToken, logout } from './services/authService';

const App = () => {
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(Boolean(getToken()));

  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  }

  const handleLogout = () => {
    logout();
    setIsLoggedIn(false);
  }

  // Only admins who have signed in can see the dashboard
  if (!isLoggedIn) {
    return (
      <>
        <ToastContainer />
        <Login onLogin={() => setIsLoggedIn(true)} />
      </>
    );
  }

  return (
    <div className="d-flex" id="wrapper">

            <Sidebar sidebarVisible={sidebarVisible}/>

            <div id="page-content-wrapper">

                <Menubar toggleSidebar={toggleSidebar} onLogout={handleLogout} />
                <ToastContainer />

                <div className="container-fluid">
                    <Routes>
                      <Route path='/add' element={<AddGrocery />} />
                      <Route path='/list' element={<ListGrocery />} />
                      <Route path='/orders' element={<Orders />} />
                      <Route path='/' element={<ListGrocery />} />
                    </Routes>
                </div>
            </div>
        </div>
  )
}

export default App;
