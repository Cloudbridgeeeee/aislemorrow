import Hero from '../components/Hero.jsx';
import Problem from '../components/Problem.jsx';
import Scanner from '../components/Scanner.jsx';
import Workspace from '../components/Workspace.jsx';
import { Features, HowItWorks, WhoFor, Compare, AwsSummary, Story, Team, Pricing, Faq, Contact, Highlights } from '../components/Sections.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <div className="pt-16"><Highlights /></div>
      <Problem />
      <Scanner />
      <Features />
      <Workspace />
      <HowItWorks />
      <WhoFor />
      <Compare />
      <AwsSummary />
      <Story />
      <Team />
      <Pricing />
      <Faq />
      <Contact />
    </>
  );
}
