import React, { useEffect, useState } from "react";
import InvestorHome from './InvestorHome';
import AdvisorHome from './AdvisorHome';

const HomePage = () => {
  const [role, setRole] = useState<"investor" | "advisor" | null>(null);

  useEffect(() => {
    // Get role from localStorage (set during login/signup)
    const userRole = localStorage.getItem('userRole') as "investor" | "advisor" | null;
    setRole(userRole || "investor");
  }, []);

  if (!role) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return role === "investor" ? <InvestorHome /> : <AdvisorHome />;
};

export default HomePage;
