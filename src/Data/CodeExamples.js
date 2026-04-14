export const codeExamples = {
  "App.jsx": `import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Features from "./Components/Features";
import Pricing from "./Components/Pricing";
import Testimonials from "./Components/Testimonials";
import Footer from "./Components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;`,

  "Hero.jsx": `export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeTab, setActiveTab] = useState("App.jsx");

  useEffect(() => {
    function handleMouseMove(event) {
      setMousePosition({ x: event.clientX, y: event.clientY });
    }

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden">
        }}
      />
    </section>
  );
}`,

  "Navbar.jsx": `import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full bg-slate-950/20 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <div className="flex items-center space-x-1">
          <span className="text-white">i4Code</span>
          <span className="text-blue-400">Flow</span>
        </div>

        <button onClick={() => setMobileMenuIsOpen((prev) => !prev)}>
          {mobileMenuIsOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
    </nav>
  );
}`,
};


export const floatingCards  = {
  'App.jsx': {
    bgColor: 'bg-blue-500/20',
    IconColor: 'text-blue-400',
    textColor: 'text-blue-200',
    contentColor: 'text-blue-300',
    icon: 'layoutDashboard',
    title: 'Smart Completion',
    content: 'Get intelligent code suggestions and autocompletions powered by AI, helping you write code faster and with fewer errors.'
  },

  'Hero.jsx': {
    bgColor: 'bg-violet-500/20',
    IconColor: 'text-violet-300',
    textColor: 'text-violet-200',
    contentColor: 'text-violet-100',
    icon: 'wand2',
    title: 'Auto Animation',
    content: 'Bring your UI to life with AI-powered animations that automatically enhance user interactions, making your application more engaging and dynamic.'
  },

  'Navbar.jsx': {
    bgColor: 'bg-emerald-500/20',
    IconColor: 'text-emerald-300',
    textColor: 'text-emerald-200',
    contentColor: 'text-emerald-100',
    icon: 'panelTop',
    title: 'Intelligent Navigation',
    content: 'Experience seamless navigation with AI-driven insights that help you find what you need faster, improving user experience and efficiency.'
  }
}
