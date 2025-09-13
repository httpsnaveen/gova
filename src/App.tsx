import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ProfileSetup from './pages/ProfileSetup';
import ApplicationStatus from './pages/ApplicationStatus';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Help from './pages/Help';
import SchemeDetails from './pages/SchemeDetails';
import ApplyScheme from './pages/ApplyScheme';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route
          path="/dashboard"
          element={
            <Layout currentPageName="Dashboard">
              <Dashboard />
            </Layout>
          }
        />
        <Route
          path="/profile-setup"
          element={
            <Layout currentPageName="ProfileSetup">
              <ProfileSetup />
            </Layout>
          }
        />
        <Route
          path="/applications"
          element={
            <Layout currentPageName="ApplicationStatus">
              <ApplicationStatus />
            </Layout>
          }
        />
        <Route
          path="/notifications"
          element={
            <Layout currentPageName="Notifications">
              <Notifications />
            </Layout>
          }
        />
        <Route
          path="/profile"
          element={
            <Layout currentPageName="Profile">
              <Profile />
            </Layout>
          }
        />
        <Route
          path="/help"
          element={
            <Layout currentPageName="Help">
              <Help />
            </Layout>
          }
        />
        <Route
          path="/scheme/:id"
          element={
            <Layout currentPageName="SchemeDetails">
              <SchemeDetails />
            </Layout>
          }
        />
        <Route
          path="/apply/:id"
          element={
            <Layout currentPageName="ApplyScheme">
              <ApplyScheme />
            </Layout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;