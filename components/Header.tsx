import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from './Logo';

export const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    // Handle scroll effect for sticky header background opacity
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location]);

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/services', label: 'Services' },
        { path: '/contact', label: 'Contact' },
    ];

    return (
        <header 
            className={`sticky top-0 z-50 transition-all duration-300 border-b border-transparent ${
                scrolled ? 'bg-[#050509]/95 backdrop-blur-md border-gray-800 shadow-lg' : 'bg-[#050509]/80 backdrop-blur-sm'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-24 md:h-32">
                    {/* Logo - Top Left aligned vertically with nav */}
                    <Link to="/" className="flex-shrink-0 hover:opacity-90 transition-opacity flex items-center">
                        {/* Usamos la variante 'header' para cargar el logo específico del encabezado */}
                        <Logo size="md" variant="header" />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link 
                                key={link.path}
                                to={link.path} 
                                className={`font-medium transition-colors uppercase text-sm tracking-wide ${
                                    location.pathname === link.path 
                                    ? 'text-primary' 
                                    : 'text-gray-300 hover:text-primary'
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link 
                            to="/booking" 
                            className="bg-primary hover:bg-blue-600 text-white px-6 py-2.5 rounded-full font-semibold shadow-lg shadow-primary/30 transition-all transform hover:-translate-y-0.5 uppercase text-xs tracking-widest"
                        >
                            Book Now
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button 
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="p-2 rounded-md text-gray-300 hover:text-primary focus:outline-none"
                            aria-label="Toggle menu"
                        >
                            <span className="material-symbols-outlined text-3xl">
                                {isMenuOpen ? 'close' : 'menu'}
                            </span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div 
                className={`md:hidden absolute top-24 left-0 w-full bg-[#050509] border-b border-gray-800 transition-all duration-300 ease-in-out overflow-hidden ${
                    isMenuOpen ? 'max-h-96 opacity-100 py-8' : 'max-h-0 opacity-0 py-0'
                }`}
            >
                <div className="flex flex-col space-y-4 px-6 text-center">
                    {navLinks.map((link) => (
                        <Link 
                            key={link.path}
                            to={link.path}
                            className={`text-lg font-medium transition-colors uppercase tracking-wide ${
                                location.pathname === link.path 
                                ? 'text-primary' 
                                : 'text-gray-300 hover:text-primary'
                            }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link 
                        to="/booking" 
                        className="bg-primary hover:bg-blue-600 text-white px-5 py-3 rounded-full font-semibold shadow-lg shadow-primary/30 transition-all uppercase text-sm tracking-wide inline-block mt-4 w-full"
                    >
                        Book Now
                    </Link>
                </div>
            </div>
        </header>
    );
};