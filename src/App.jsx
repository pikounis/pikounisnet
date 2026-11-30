import { useLayoutEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Theme } from '@radix-ui/themes';
import Navbar from './components/Navbar/Navbar.jsx';
import Footer from './components/Footer/Footer.jsx';
import Home from './Routes/Home/Home.jsx';
import Timeline from './Routes/Timeline/Timeline.jsx';
import Projects from './Routes/Projects/Projects.jsx';
import useAppearance from './hooks/useAppearance.js';

function ScrollToTop() {
    const { pathname, hash } = useLocation();
    // Jump (not smooth-scroll) to the top before the new page paints; the global
    // smooth scrolling is only meant for in-page links like #contact.
    useLayoutEffect(() => {
        if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, [pathname, hash]);
    return null;
}

function App() {
    const [appearance, toggleAppearance] = useAppearance();

    return (
        <Theme
            appearance={appearance}
            accentColor="indigo"
            grayColor="slate"
            radius="large"
            panelBackground="translucent"
        >
            <ScrollToTop />
            <div className="app-shell">
                <Navbar appearance={appearance} onToggleAppearance={toggleAppearance} />
                <main className="app-main">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/timeline" element={<Timeline />} />
                        <Route path="/projects" element={<Projects />} />
                        <Route path="*" element={<Home />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Theme>
    );
}

export default App;
