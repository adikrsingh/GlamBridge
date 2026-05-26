import { Navigate, Route, Routes } from 'react-router-dom';
import { Footer, Navbar } from './components/Layout';
import { MobileSidebar } from './components/MobileSidebar';
import { useRole } from './hooks/useRole';
import { AuthPage, BrandProfile, DashboardBrand, DashboardModel, ExploreBrands, ExploreModels, LandingPage, ModelProfile } from './pages/Pages';
import { ContinueAsBrandPage, ContinueAsModelPage } from './pages/RoleExperiencePages';

const App = () => {
  const { role, setRole } = useRole();
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/models" element={<ExploreModels />} />
        <Route path="/brands" element={<ExploreBrands />} />
        <Route path="/model/:id" element={<ModelProfile />} />
        <Route path="/brand/:id" element={<BrandProfile />} />
        <Route path="/auth" element={<AuthPage setRole={setRole} />} />
        <Route path="/continue/model" element={<ContinueAsModelPage />} />
        <Route path="/continue/brand" element={<ContinueAsBrandPage />} />
        <Route path="/dashboard/model" element={<DashboardModel />} />
        <Route path="/dashboard/brand" element={<DashboardBrand />} />
        <Route path="/dashboard" element={<Navigate to={role === 'brand' ? '/dashboard/brand' : '/dashboard/model'} />} />
      </Routes>
      <MobileSidebar />
      <Footer />
    </div>
  );
};

export default App;
