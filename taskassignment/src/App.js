import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Header from './components/Layout/Header';
import Navigation from './components/Layout/Navigation';

import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import CampaignList from './components/Dashboard/CampaignList';
import CampaignForm from './components/Dashboard/CampaignForm';
import UsersList from './components/Dashboard/UsersList';

import './App.css';
import './dashboard.css';

// No dummy campaigns. All campaigns will be loaded from API.

function App() {
  // Try to load user from localStorage (if JWT/token based)
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  // Dashboard stats state
  const [totalCampaigns, setTotalCampaigns] = useState(null);
  const [totalImpressions, setTotalImpressions] = useState(null);
  const [totalClicks, setTotalClicks] = useState(null);
  const [totalConversions, setTotalConversions] = useState(null);

  React.useEffect(() => {
    if (!user) return;
    // Fetch all dashboard stats in parallel
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers = token ? { 'Authorization': `Bearer ${token}` } : {};
        const [
          campaignsRes,
          impressionsRes,
          clicksRes,
          conversionsRes
        ] = await Promise.all([
          fetch('http://localhost:4000/api/campaigns/stats/total-campaigns', { headers }),
          fetch('http://localhost:4000/api/campaigns/stats/total-impressions', { headers }),
          fetch('http://localhost:4000/api/campaigns/stats/total-clicks', { headers }),
          fetch('http://localhost:4000/api/campaigns/stats/total-conversions', { headers })
        ]);
        const campaignsData = await campaignsRes.json();
        const impressionsData = await impressionsRes.json();
        const clicksData = await clicksRes.json();
        const conversionsData = await conversionsRes.json();
        setTotalCampaigns(campaignsData.totalCampaigns ?? 0);
        setTotalImpressions(impressionsData.totalImpressions ?? 0);
        setTotalClicks(clicksData.totalClicks ?? 0);
        setTotalConversions(conversionsData.totalConversions ?? 0);
      } catch (err) {
        setTotalCampaigns('-');
        setTotalImpressions('-');
        setTotalClicks('-');
        setTotalConversions('-');
      }
    };
    fetchStats();
  }, [user]);
  const [campaigns, setCampaigns] = useState([]);

  const [loading, setLoading] = useState(false);

  





  // handleAddCampaign is not used for dashboard anymore, as campaigns come from API directly.

  // handleEditCampaign is not used for dashboard anymore.

  // handleDeleteCampaign is not used for dashboard anymore.

  // Fetch campaigns from API
  React.useEffect(() => {
    if (!user) return;
    setLoading(true);
    const token = localStorage.getItem('token');
    const headers = token ? { 'Authorization': `Bearer ${token}` } : {};
    fetch('http://localhost:4000/api/campaigns', { headers })
      .then(res => res.json())
      .then(data => {
        console.log('API /api/campaigns response:', data);
        setCampaigns(Array.isArray(data.data) ? data.data : []);
        setLoading(false);
      })
      .catch(() => {
        setCampaigns([]);
        setLoading(false);
      });
  }, [user]);
  const filteredCampaigns = campaigns; // No filtering, show all from API

  return (
    <Router>
      <Routes>
        {user ? (
          <>
            <Route path="/dashboard" element={
              <div className="min-h-screen bg-gray-50">
                <Header user={user} onLogout={() => {
                  setUser(null);
                  localStorage.removeItem('user');
                }} />
                <div className="dashboard-main">
                  <Navigation />
                  <main className="dashboard-content">
                    {/* Dashboard Overview Card */}
                    <div className="dashboard-overview-card">
                      <h2 className="dashboard-overview-title">Welcome, {user?.name || user?.username || user?.email || 'User'}!</h2>
                      <div className="dashboard-overview-stats">
                        <div className="dashboard-overview-stat">
                          <div className="dashboard-overview-stat-label">Total Campaigns</div>
                          <div className="dashboard-overview-stat-value">{totalCampaigns === null ? <span>...</span> : totalCampaigns}</div>
                        </div>
                        <div className="dashboard-overview-stat">
                          <div className="dashboard-overview-stat-label">Total Impressions</div>
                          <div className="dashboard-overview-stat-value">{totalImpressions === null ? <span>...</span> : totalImpressions}</div>
                        </div>
                        <div className="dashboard-overview-stat">
                          <div className="dashboard-overview-stat-label">Total Clicks</div>
                          <div className="dashboard-overview-stat-value">{totalClicks === null ? <span>...</span> : totalClicks}</div>
                        </div>
                        <div className="dashboard-overview-stat">
                          <div className="dashboard-overview-stat-label">Total Conversions</div>
                          <div className="dashboard-overview-stat-value">{totalConversions === null ? <span>...</span> : totalConversions}</div>
                        </div>
                      </div>
                    </div>

                    <CampaignList
                      campaigns={filteredCampaigns}
                      loading={loading}
                    />
                  </main>
                </div>
              </div>
            } />
            <Route path="/campaigns" element={
              <div className="min-h-screen bg-gray-50">
                <Header user={user} onLogout={() => {
                  setUser(null);
                  localStorage.removeItem('user');
                }} />
                <div className="dashboard-main">
                  <Navigation />
                  <main className="dashboard-content">
                    <CampaignForm loading={loading} />
                  </main>
                </div>
              </div>
            } />
            <Route path="/users" element={
              <div className="min-h-screen bg-gray-50">
                <Header user={user} onLogout={() => {
                  setUser(null);
                  localStorage.removeItem('user');
                }} />
                <div className="dashboard-main">
                  <Navigation />
                  <main className="dashboard-content">
                    {/* Users List */}
                    <React.Suspense fallback={<div>Loading users...</div>}>
                      <UsersList />
                    </React.Suspense>
                  </main>
                </div>
              </div>
            } />
          </>
        ) : (
          <>
            <Route path="/signup" element={<SignupRoute setUser={setUser} />} />
            <Route path="/" element={<LoginRoute setUser={setUser} />} />
          </>
        )}
      </Routes>
    </Router>
  );
}

// Wrapper components to use useNavigate inside Route elements
function SignupRoute({ setUser }) {
  const navigate = useNavigate();
  return (
    <Signup
      onSignupSuccess={(userObj) => {
        setUser(userObj);
        localStorage.setItem('user', JSON.stringify(userObj));
        navigate('/');
      }}
    />
  );
}

function LoginRoute({ setUser }) {
  const navigate = useNavigate();
  return (
    <Login
      onLoginSuccess={(userObj) => {
        setUser(userObj);
        localStorage.setItem('user', JSON.stringify(userObj));
      }}
      onToggle={() => navigate('/signup')}
    />
  );
}

export default App;
