import Navbar from './components/navbar/Navbar';
import Hero from './components/hero/Hero';
import About from './components/about/About';
import Status from './components/status/Status';
import Skills from './components/skills/Skills';
import Experience from './components/experience/Experience';
import Projects from './components/projects/Projects';
import Certificates from './components/certificates/Certificates';
import Contact from './components/contact/Contact';
import Footer from './components/footer/Footer';
import ScrollToTop from './components/scroll-to-top/ScrollToTop';

export default function Home() {
    return (
        <div className="bg-[#F8FAFC] text-slate-900 transition-colors duration-300 dark:bg-[#050816] dark:text-white">
            <Navbar />

            <main id="main-content">
                <Hero />

                <section className="lg:py-3">
                    <div className="px-3 lg:px-6 grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
                        <About />
                        <Status />
                    </div>
                </section>

                <Skills />

                <Experience />

                <Projects />

                <section className="lg:py-3">
                    <div className="px-3 lg:px-6 grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-5 items-stretch">
                        <Certificates />
                        <Contact />
                    </div>
                </section>
            </main>

            <Footer />

            <ScrollToTop />
        </div>
    );
}