import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './componenets/Layout/Layout';
import LoginPage from './Pages/LoginPage';
import ClaimsQueuePage from './Pages/ClaimsQueue';
import ClaimDetailsPage from './Pages/ClaimDetailsPage';

function App() {
  // Set to true to bypass login for development; false to test the redirect logic
  const isAuthenticated = true; 

  return (
    <Router>
      <Routes>
        {/* Landing Page: Login Gateway */}
        <Route path="/" element={<LoginPage />} />

        {/* Protected Admin Shell */}
        <Route 
          path="/admin/*" 
          element={
            isAuthenticated ? (
              <Layout>
                <Routes>
                  {/* Active Page: Main Claims Queue */}
                  <Route path="queue" element={<ClaimsQueuePage />} />
                  
                  {/* Placeholder: Dashboard (Scheduled for Day 3/4) */}
                  <Route path="dashboard" element={
                    <div className="flex items-center justify-center h-full">
                      <div className="p-8 bg-white border border-slate-300 shadow-sm rounded-lg text-center">
                        <h2 className="text-2xl font-black text-slate-800">Dashboard</h2>
                        <p className="text-slate-500 mt-2 italic font-medium">System Statistics Loading Soon...</p>
                      </div>
                    </div>
                  } />
                  {/* Placeholder: Approved Claims History (Scheduled for Day 3/4) */}
                  <Route path="history" element={
                    <div className="flex items-center justify-center h-full">
                      <div className="p-6 w-screen bg-white border border-slate-300 shadow-sm rounded-lg text-center">
                        <h2 className="text-2xl font-black text-slate-800">Approved Claims History</h2>
                        <p className="text-slate-500 mt-2 italic font-medium">Historical Data Coming Soon...</p>
                      </div>
                    </div>
                  } />
                  {/* Dynamic Route: Claim Review Page */}
                  <Route path="review/:claimId" element={<ClaimDetailsPage />} />
                  {/* Logout Route: Redirects to Login */}
                  <Route path="logout" element={<Navigate to="/" replace />} 

                  />
                  {/* Redirect any unknown admin routes to the claims queue */}

                  
                  
                  <Route path="*" element={<Navigate to="queue" replace />} />
                </Routes>
              </Layout>
            ) : (
              <Navigate to="/" replace />
            )
          } 
        />

        {/* Global Fallback: Redirect unknown URLs to Login */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
