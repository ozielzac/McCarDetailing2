import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-[#050509] border-t border-gray-800 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-4">
                    
                    {/* Brand Section */}
                    <div className="flex flex-col items-center md:items-start gap-4">
                        <Link to="/">
                            <Logo size="sm" />
                        </Link>
                        <p className="text-gray-500 text-xs max-w-xs text-center md:text-left">
                            Premium auto detailing services delivering showroom perfection.
                        </p>
                    </div>

                    {/* Contact Info */}
                    <div className="flex flex-col sm:flex-row gap-6 sm:gap-12 text-sm text-gray-400 font-medium">
                        <a className="hover:text-primary transition-colors flex items-center gap-2 justify-center" href="tel:+12144285223">
                            <span className="material-symbols-outlined text-primary text-lg">call</span>
                            214-428-5223
                        </a>
                        <span className="hidden sm:block text-gray-700">|</span>
                        <a className="hover:text-primary transition-colors flex items-center gap-2 justify-center" href="mailto:info@mccardetailing.com">
                            <span className="material-symbols-outlined text-primary text-lg">mail</span>
                            info@mccardetailing.com
                        </a>
                    </div>

                    {/* Copyright */}
                    <div className="text-gray-600 text-xs">
                        © {new Date().getFullYear()} MC Car Detailing. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
};