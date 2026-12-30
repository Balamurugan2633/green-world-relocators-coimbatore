import Enquiry from './components/Enquiry.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import { Areas, Closing, Faq, Footer, Intro, MobileBar, Process, Quotation } from './components/Sections.jsx';
import useEnquiry from './useEnquiry.js';

export default function App() {
  const { enquiry, update, goToEnquiry, startEnquiry } = useEnquiry();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero enquiry={enquiry} update={update} goToEnquiry={goToEnquiry} />
        <Intro />
        <Services startEnquiry={startEnquiry} />
        <Quotation startEnquiry={startEnquiry} />
        <Process />
        <Areas startEnquiry={startEnquiry} />
        <Enquiry enquiry={enquiry} update={update} />
        <Faq />
        <Closing />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
