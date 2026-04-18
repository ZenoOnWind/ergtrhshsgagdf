import { FloatingStars } from './components/FloatingStars';
import { MinimalHero } from './components/MinimalHero';
import { ElegantDivider } from './components/ElegantDivider';
import { CelestialQuote } from './components/CelestialQuote';
import { InteractiveHearts } from './components/InteractiveHearts';
import { MinimalFooter } from './components/MinimalFooter';

export default function App() {
  return (
    <div className="relative min-h-screen bg-black overflow-x-hidden antialiased">
      <FloatingStars />
      <MinimalHero />
      <ElegantDivider />
      <CelestialQuote />
      <InteractiveHearts />
      <MinimalFooter />
    </div>
  );
}
