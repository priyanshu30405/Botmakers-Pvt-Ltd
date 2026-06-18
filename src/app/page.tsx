import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Events from '@/components/Events';
import Pillars from '@/components/Pillars';
import Disciplines from '@/components/Disciplines';
import Leaderboard from '@/components/Leaderboard';
import RegisterForms from '@/components/RegisterForms';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      {/* Dynamic cyber lighting header */}
      <Header />
      
      <main className="flex-grow">
        {/* Parallax Cyber Hero */}
        <Hero />
        
        {/* Dynamic bracket and calendar events */}
        <Events />
        
        {/* Skill divisions, pillars and user journey */}
        <Pillars />
        
        {/* Interactive card-based robotics disciplines */}
        <Disciplines />
        
        {/* Searchable leaderboard table alongside advantages */}
        <Leaderboard />
        
        {/* Multi-role ecosystem registration forms */}
        <RegisterForms />
      </main>
      
      {/* Unified footer with sponsors */}
      <Footer />
    </>
  );
}
