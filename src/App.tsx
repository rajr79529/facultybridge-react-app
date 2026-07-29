import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { ToastStack } from './components/ToastStack';
import { useMarketplace } from './context/MarketplaceContext';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { AvailabilityPage } from './pages/AvailabilityPage';
import { CollegeDashboard } from './pages/CollegeDashboard';
import { ContractsPage } from './pages/ContractsPage';
import { DiscoverFaculty } from './pages/DiscoverFaculty';
import { HiringPipeline } from './pages/HiringPipeline';
import { MessagesPage } from './pages/MessagesPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { OpportunitiesPage } from './pages/OpportunitiesPage';
import { ProfessorDashboard } from './pages/ProfessorDashboard';
import { ProfessorProfilePage } from './pages/ProfessorProfilePage';

function RoleSync() {
  const location = useLocation();
  const { role, setRole } = useMarketplace();
  const routeRole = location.pathname.startsWith('/professor') ? 'professor' : location.pathname.startsWith('/college') ? 'college' : role;
  useEffect(() => {
    if (routeRole !== role) setRole(routeRole);
  }, [routeRole, role, setRole]);
  return null;
}

export default function App() {
  return (
    <>
      <RoleSync />
      <AppShell>
        <Routes>
          <Route path="/" element={<Navigate to="/college" replace />} />
          <Route path="/college" element={<CollegeDashboard />} />
          <Route path="/college/discover" element={<DiscoverFaculty />} />
          <Route path="/college/pipeline" element={<HiringPipeline />} />
          <Route path="/college/messages" element={<MessagesPage />} />
          <Route path="/college/contracts" element={<ContractsPage />} />
          <Route path="/college/onboarding" element={<OnboardingPage />} />
          <Route path="/professor" element={<ProfessorDashboard />} />
          <Route path="/professor/opportunities" element={<OpportunitiesPage />} />
          <Route path="/professor/applications" element={<ApplicationsPage />} />
          <Route path="/professor/availability" element={<AvailabilityPage />} />
          <Route path="/professor/messages" element={<MessagesPage />} />
          <Route path="/professor/profile" element={<ProfessorProfilePage />} />
          <Route path="*" element={<Navigate to="/college" replace />} />
        </Routes>
      </AppShell>
      <ToastStack />
    </>
  );
}
