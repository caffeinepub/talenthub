import { HeroSection } from './components/HeroSection';
import { RegistrationForm } from './components/RegistrationForm';
import { CompanyOverview } from './components/CompanyOverview';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <RegistrationForm />
      <CompanyOverview />
      <Footer />
    </div>
  );
}

export default App;
