import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Projects } from '@/components/Projects';
import { Experience } from '@/components/Experience';
import { Skills } from '@/components/Skills';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { FloatingSocialButtons } from '@/components/FloatingSocialButtons';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-bgMain text-textPrimary">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Contact />
      <Footer />
      <FloatingSocialButtons />
    </main>
  );
}
