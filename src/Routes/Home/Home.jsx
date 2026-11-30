import Hero from './sections/Hero.jsx';
import Highlights from './sections/Highlights.jsx';
import About from './sections/About.jsx';
import Skills from './sections/Skills.jsx';
import Technologies from './sections/Technologies.jsx';
import Certifications from './sections/Certifications.jsx';
import Contact from './sections/ContactForm.jsx';

function Home() {
    return (
        <>
            <Hero />
            <Highlights />
            <About />
            <Skills />
            <Technologies />
            <Certifications />
            <Contact />
        </>
    );
}

export default Home;
