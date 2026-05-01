import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../components/Logo';

export const Services: React.FC = () => {
    return (
        <div className="bg-background-dark text-text-silver font-body overflow-x-hidden">
            {/* Header Section for Services */}
            <section className="relative flex min-h-[400px] flex-col justify-center items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-background-dark/90 via-background-dark/70 to-background-dark z-10"></div>
                    <div 
                        className="w-full h-full bg-cover bg-center bg-no-repeat opacity-60" 
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA9cfCPjux4rcNNWevP7t1Biw6YsAtEtx7-fWfCpHMLB8e2NNLY7qq9vKFuok-HUpSUOcDgfQhyb4zQ1xSFIlshOgF2sgFsWFgomb6XdDF_GVg_8aBcpakLDqqs24R_5tLI9NKkmjyH10dYjmVEGKdDf7Pk6JgEXwACP22JF49sFwLuB3iKJ1nM0vV01GWLXA24lOzN_X2Q7wRTRGNujQJ7gqKCIlekC0JXvaclI0AcrWA9FeOQXnCCr_zeOw55KVFQVkIMtgF0FIF2")' }}
                    ></div>
                </div>
                
                <div className="relative z-20 layout-container flex flex-col items-center px-4 md:px-10 text-center max-w-5xl mx-auto py-10">
                    {/* Brand Reinforcement: Logo at top of page content */}
                    <div className="mb-8 animate-dropIn">
                        <Logo size="lg" />
                    </div>

                    <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4 border border-primary/30 px-4 py-1.5 rounded-full bg-primary/10 font-body">
                        Premium Auto Care
                    </span>
                    {/* H1 - font-display */}
                    <h1 className="text-white text-4xl md:text-6xl font-display font-black leading-tight tracking-tight mb-6">
                        Our Detailing Services
                    </h1>
                    <p className="text-text-silver text-lg font-medium leading-relaxed max-w-2xl font-body">
                        Simple, transparent pricing for showroom quality results.
                    </p>
                </div>
            </section>

            <main className="flex flex-col items-center px-4 md:px-10 lg:px-20 py-20 bg-background-dark relative">
                <div className="w-full max-w-7xl flex flex-col gap-24">
                    
                    {/* Service 1: Full Detail (The Main Focus) */}
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="w-full lg:w-1/2">
                            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-black/80 group border border-white/5">
                                <div className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB2vGchStgMBUlJA-P4Fgta0j2U2-08HOB6_dCqpTvu_5Pqitu7loB4oND2NYNwdhqGIh-y57ymSW8UL4ReF4ap7Ddpfv84GFMaLKc7mBp1WHe6p0b2EYIJxUEaA4kV8GEJXVSMG5AKC4pf1UsGC6O1a-L7PNpr1PXxdVbxFzsp5n__oiJh3zVyzdiI51anh0TNHHOeNuM1moD2dqJeLNbtdpUwNGvh6XmaP4KpiOEQ9f3DRj_fH6xBIYjRLrq-CEzSAUT9I5QMi85Z")' }}></div>
                                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 via-transparent to-transparent"></div>
                                {/* Popular Badge */}
                                <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold uppercase py-1.5 px-3 rounded-full shadow-lg">
                                    Best Value
                                </div>
                            </div>
                        </div>
                        <div className="w-full lg:w-1/2 flex flex-col gap-6">
                            <div className="flex items-center gap-3 text-primary">
                                <span className="material-symbols-outlined text-3xl">stars</span>
                                <span className="font-bold uppercase tracking-widest text-sm text-text-silver font-body">Complete Package</span>
                            </div>
                            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">Interior & Exterior Detail</h2>
                            <p className="text-text-silver/80 text-lg leading-relaxed font-body">
                                Our signature "Reset Button" for your vehicle. We meticulously clean every inch of the interior and provide a gentle hand wash for the exterior. Perfect for maintaining your daily driver or prepping a car for sale.
                            </p>
                            
                            {/* Included List */}
                            <div className="py-6 bg-card-dark/50 rounded-xl px-6 border border-white/5">
                                <h4 className="text-white font-body font-bold mb-4 tracking-wide uppercase text-sm">What's Included:</h4>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {['Deep Vacuuming', 'Interior Wipe Down', 'Leather Conditioning', 'Exterior Hand Wash', 'Wheel & Tire Clean', 'Window Cleaning', 'Spray Wax'].map(item => (
                                        <li key={item} className="flex items-center gap-2 text-text-silver text-sm font-body">
                                            <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Pricing Block */}
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-6 border-t border-white/10 gap-4">
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-2xl font-display font-bold text-white">$110</span>
                                        <span className="text-sm text-text-silver/60">Small Cars (Coupes/Sedans)</span>
                                    </div>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-2xl font-display font-bold text-white">$130</span>
                                        <span className="text-sm text-text-silver/60">Larger (SUVs/Trucks)</span>
                                    </div>
                                </div>
                                <Link to="/booking" className="w-full sm:w-auto text-center bg-primary hover:bg-blue-600 text-white px-8 py-3 rounded-full font-bold transition-all flex items-center justify-center gap-2 uppercase tracking-wide text-xs md:text-sm font-body shadow-lg shadow-primary/20">
                                    Book Now
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Service 2: Individual Packages (Interior or Exterior) - REVERTED TO STANDARD LAYOUT BUT WITH NEW BOX */}
                    <div className="flex flex-col lg:flex-row-reverse gap-12 items-center">
                        <div className="w-full lg:w-1/2">
                            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-black/80 group border border-white/5">
                                {/* Using a different generic car image for variety */}
                                <div className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2070&auto=format&fit=crop")' }}></div>
                                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 via-transparent to-transparent"></div>
                            </div>
                        </div>
                        <div className="w-full lg:w-1/2 flex flex-col gap-6">
                            <div className="flex items-center gap-3 text-primary">
                                <span className="material-symbols-outlined text-3xl">cleaning_services</span>
                                <span className="font-bold uppercase tracking-widest text-sm text-text-silver font-body">Individual Packages</span>
                            </div>
                            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">Interior OR Exterior Only</h2>
                            <p className="text-text-silver/80 text-lg leading-relaxed font-body">
                                Don't need the full package? Choose specialized care for just the inside or outside of your vehicle.
                            </p>
                            
                            {/* STYLED "WHAT'S INCLUDED" BOX (KEPT FROM PREVIOUS REQUEST) */}
                            <div className="py-6 bg-card-dark/50 rounded-xl px-6 border border-white/5">
                                <h4 className="text-white font-body font-bold mb-4 tracking-wide uppercase text-sm">What's Included:</h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <span className="text-primary text-xs font-bold uppercase tracking-widest mb-3 block border-b border-primary/20 pb-1">Interior Option</span>
                                        <ul className="space-y-2">
                                            {['Deep Vacuuming', 'Surface Wipe Down', 'Leather Conditioning', 'Windows (Inside)'].map(item => (
                                                <li key={item} className="flex items-center gap-2 text-text-silver text-sm font-body">
                                                    <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <span className="text-primary text-xs font-bold uppercase tracking-widest mb-3 block border-b border-primary/20 pb-1">Exterior Option</span>
                                        <ul className="space-y-2">
                                            {['Hand Wash', 'Wheel & Tire Clean', 'Spray Wax', 'Windows (Outside)'].map(item => (
                                                <li key={item} className="flex items-center gap-2 text-text-silver text-sm font-body">
                                                    <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Pricing Block */}
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-6 border-t border-white/10 gap-4">
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-2xl font-display font-bold text-white">$70</span>
                                        <span className="text-sm text-text-silver/60">Small Cars (Coupes/Sedans)</span>
                                    </div>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-2xl font-display font-bold text-white">$80</span>
                                        <span className="text-sm text-text-silver/60">Larger (SUVs/Trucks)</span>
                                    </div>
                                </div>
                                <Link to="/booking" className="w-full sm:w-auto text-center bg-transparent border border-primary/50 hover:bg-primary/10 text-primary hover:text-white px-8 py-3 rounded-full font-bold transition-all flex items-center justify-center gap-2 uppercase tracking-wide text-xs md:text-sm font-body">
                                    Book This
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Service 3: Custom Services - Layout adjusted to lg:flex-row (Image Left) for alternating flow */}
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="w-full lg:w-1/2">
                            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-black/80 group border border-white/5">
                                <div className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCcdnKuI9zNFJQS6alWhWDsihPqvXTWOicQ37aKYPZE-VDOXYK-owk7zYNxwCD0nRtkv_ln42ad-WbQHFGE9wD6hJGar7p97oozkRxUbIWwGKxSQBFwlSd4CUi3SHnxgMP1lXW2Gss54A2u_8BUvcRZbMgQq05am9Uxf3ZR_FFQev2jOignLxN2TqfzkDvmWhjOq07FJ14KvXhFS53LruGGXdKJygsWX9HDSAQWCx6_OAZjbWxYYQ1c6oEAeQRi1QM-OVS4QJczOeRZ")' }}></div>
                                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 via-transparent to-transparent"></div>
                            </div>
                        </div>
                        <div className="w-full lg:w-1/2 flex flex-col gap-6">
                            <div className="flex items-center gap-3 text-primary">
                                <span className="material-symbols-outlined text-3xl">add_circle</span>
                                <span className="font-bold uppercase tracking-widest text-sm text-text-silver font-body">Tailored Solutions</span>
                            </div>
                            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">Custom Services</h2>
                            <p className="text-text-silver/80 text-lg leading-relaxed font-body">
                                Every vehicle is different. If you have specific needs such as excessive pet hair removal, deep stain extraction, or just need a quick exterior wash without the interior, we can help.
                            </p>
                            <div className="py-6 bg-card-dark/50 rounded-xl px-6 border border-white/5">
                                <h4 className="text-white font-body font-bold mb-4 tracking-wide uppercase text-sm">Popular Add-ons:</h4>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {['Pet Hair Removal', 'Stain Extraction', 'Engine Bay Cleaning', 'Headlight Restoration'].map(item => (
                                        <li key={item} className="flex items-center gap-2 text-text-silver text-sm font-body">
                                            <span className="material-symbols-outlined text-primary text-lg">add</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex items-center justify-between pt-6 border-t border-white/10">
                                <div className="flex flex-col">
                                    <span className="text-xs text-text-silver/60 uppercase tracking-wide font-body">Price</span>
                                    <span className="text-xl font-display font-bold text-white">Varies by Service</span>
                                </div>
                                <Link to="/contact" className="bg-transparent border border-white/20 hover:bg-white hover:text-black text-white px-8 py-3 rounded-full font-bold transition-all flex items-center gap-2 uppercase tracking-wide text-xs md:text-sm font-body">
                                    Contact Us
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};