import { useEffect } from 'react';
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
    useEffect(() => {
        if (!hash) window.scrollTo(0, 0);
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
