import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import './navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const scrollToSection = (sectionId) => {
        // If we're not on the home page, navigate to home first
        if (location.pathname !== '/') {
            navigate('/');
            // Wait a bit for the page to load, then scroll
            setTimeout(() => {
                scrollToSectionOnHome(sectionId);
            }, 100);
        } else {
            scrollToSectionOnHome(sectionId);
        }
        
        // Close mobile menu if open
        if (isMobileMenuOpen) {
            toggleMobileMenu();
        }
    };

    const scrollToSectionOnHome = (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const sectionTop = section.offsetTop - navHeight;
            window.scrollTo({
                top: sectionTop,
                behavior: 'smooth'
            });
        }
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
        document.body.style.overflow = !isMobileMenuOpen ? 'hidden' : '';
    };

    // Close mobile menu when route changes
    useEffect(() => {
        if (isMobileMenuOpen) {
            setIsMobileMenuOpen(false);
            document.body.style.overflow = '';
        }
    }, [location.pathname]);

    return (
        <>
            <nav className={`pulsenavbar ${isScrolled ? 'scrolled' : ''}`}>
                <div className="navbarr-container">
                    <div className="logo">
                        <Link to="/">
                            <img src="logo.svg" alt="PulseOne Logo" />
                            <span className="logo-text">PulseOne</span>
                         </Link> 
                        
                    </div>

                    <div className="navv-links">
                         <Link to="/about" className="nav-link">About Us</Link>
                        <a onClick={() => scrollToSection('problems')} className="nav-link">
                            Problems
                        </a>
                        <a onClick={() => scrollToSection('benefits')} className="nav-link">
                            Benefits
                        </a>
                        <a onClick={() => scrollToSection('pillars')} className="nav-link">
                            PulseOne Ecosystem
                        </a>
                        <a onClick={() => scrollToSection('faq')} className="nav-link">
                            FAQs
                        </a>
                       <Link to="/contact">
                    <button className="btnn">
                        Get Started
                    </button>
                   </Link>
                    </div>

                    <button
                        className={`mobile-menu-btn ${isMobileMenuOpen ? 'open' : ''}`}
                        onClick={toggleMobileMenu}
                        aria-label="Toggle mobile menu"
                    >
                        <svg
                            className="hamburger-icon"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#61E768"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <line x1="3" y1="12" x2="21" y2="12" />
                            <line x1="3" y1="18" x2="21" y2="18" />
                        </svg>
                    </button>
                </div>
            </nav>

            <div
                className={`mobile-menu-overlay ${isMobileMenuOpen ? 'open' : ''}`}
                onClick={toggleMobileMenu}
            ></div>

            <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
                <div className="mobile-menu-header">
                    <div className="mobile-menu-logo">
                        <img src="logo.svg" alt="PulseOne Logo" />
                        <span className="logo-text">PulseOne</span>
                    </div>
                    <button
                        className="mobile-menu-close"
                        onClick={toggleMobileMenu}
                        aria-label="Close mobile menu"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                <nav className="mobile-menu-nav">
                    <Link to="/about" className="mobile-menu-link">About Us</Link>
                    <a onClick={() => scrollToSection('problems')} className="mobile-menu-link">
                        Problems
                    </a>
                    <a onClick={() => scrollToSection('benefits')} className="mobile-menu-link">
                        Benefits
                    </a>
                    <a onClick={() => scrollToSection('pillars')} className="mobile-menu-link">
                        PulseOne Ecosystem
                    </a>
                    <a onClick={() => scrollToSection('faq')} className="mobile-menu-link">
                        FAQs
                    </a>
                </nav>

                <div className="mobile-menu-footer">
                   <Link to="/contact">
                    <button className="btnn">
                        Get Started
                    </button>
                   </Link>
                </div>

            </div>
        </>
    );
};

export default Navbar;