import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import DonorRegistration from "./pages/DonorRegistration";
import RecipientRegistration from "./pages/RecipientRegistration";
import MatchDashboard from "./pages/MatchDashboard";

function App() {
    return (
        <Router>
            <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
                <h1>Organ Donation Platform</h1>
                <nav style={{ marginBottom: "20px" }}>
                    <Link to="/donor"><button>Donor Registration</button></Link>
                    <Link to="/recipient"><button>Recipient Registration</button></Link>
                    <Link to="/dashboard"><button>Match Dashboard</button></Link>
                </nav>

                <Routes>
                    <Route path="/donor" element={<DonorRegistration />} />
                    <Route path="/recipient" element={<RecipientRegistration />} />
                    <Route path="/dashboard" element={<MatchDashboard />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
