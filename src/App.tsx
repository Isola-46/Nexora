/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Partners from './components/Partners';
import Stats from './components/Stats';
import Features from './components/Features';
import Markets from './components/Markets';
import AppCTA from './components/AppCTA';
import Testimonials from './components/Testimonials';
import Insights from './components/Insights';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050507] text-white font-sans selection:bg-blue-500/30 selection:text-white">
      <Navbar />
      <Hero />
      <Partners />
      <Stats />
      <Features />
      <Markets />
      <AppCTA />
      <Testimonials />
      <Insights />
      <Footer />
    </div>
  );
}

