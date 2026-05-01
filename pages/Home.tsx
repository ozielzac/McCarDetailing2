import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../components/Logo';

const ServiceCard = ({ icon, title, desc, popular }: { icon: string, title: string, desc: string, popular?: boolean }) => (
    <div className={`group relative bg-[#0B0F19]/95 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col h-full hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 ${popular ? 'ring-1 ring-primary/30' : ''}`}>
        {popular && (
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white text-[10px] font-bold uppercase py-1 px-3 rounded-full shadow-lg z-20 tracking-wider font-body">
                Popular
            </div>
        )}
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors text-primary duration-300">
            <span className="material-symbols-outlined text-2xl">{icon}</span>
        </div>
        {/* Font-display maintained per request */}
        <h3 className="font-display font-bold text-xl text-white mb-3 uppercase tracking-wide italic">{title}</h3>
        <p className="text-text-gray text-sm mb-6 flex-grow leading-relaxed opacity-80 font-body">
            {desc}
        </p>
        <div className="mt-auto pt-4 border-t border-gray-800">
            <Link to="/booking" className="w-full flex items-center justify-center bg-transparent border border-primary/30 hover:bg-primary text-white text-sm font-semibold py-3 rounded-lg transition-all shadow-glow hover:shadow-glow-hover uppercase tracking-wide font-body">
                Book Now
            </Link>
        </div>
    </div>
);

export const Home: React.FC = () => {
    return (
        <div className="font-body">
            {/* Hero Section */}
            {/* Adjusted pt to 24 (mobile) and 28 (desktop) to move logo higher on small screens while safe on desktop */}
            <section className="relative min-h-[90vh] flex flex-col justify-start pt-24 md:pt-28 pb-12 overflow-hidden bg-background-custom" id="home">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <img 
                        alt="Sleek dark sports car being detailed" 
                        className="w-full h-full object-cover object-center opacity-40 animate-[pulse_10s_ease-in-out_infinite] scale-105" 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTO3-TIBojJkodSCCQdiGeY9gz9rE5w8h-op87YMHQw2GgSKGTdyUM6rO7LJWZxe3LLDYeVB0yeANwu5tqgUX72bPaIjP7uftwJFmTD_4SG4pcHocM1X0lFM31cOD-H-lyxCTs8SB9XgjMFFiasggSlLFZQo_sRDiozoOYXCdCZztn1oXgM8ZdLh3D76J_w9d-_1oO7DAQ4uNPyf-pXmE_zhXNH01f1R4rYcKn-svcl4ID3y5iqGY5RFMZ1vLvLdB4V6tqJxJv3qYL"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-custom via-background-custom/80 to-transparent"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-background-custom via-transparent to-transparent"></div>
                </div>

                {/* Hero Content */}
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-start items-center text-center">
                    
                    {/* Logo in Hero */}
                    {/* We separate the animation (dropIn) from the static transform (scale-110) by nesting. 
                        The outer div handles the drop animation, the inner div handles the size scaling. */}
                    <div className="mb-10 animate-dropIn">
                        <div className="transform scale-110 origin-center">
                            <Logo size="xl" className="mx-auto" />
                        </div>
                    </div>

                    {/* Slogan Container */}
                    <div className="mb-12 max-w-6xl relative z-20">
                        {/* Main Heading H1 - Maintained reduced text size */}
                        <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl mb-2 tracking-tighter uppercase italic leading-[0.8] drop-shadow-lg">
                            {/* Metallic Silver Animation: Gray -> White -> Gray */}
                            <span className="block bg-gradient-to-r from-gray-400 via-white to-gray-400 bg-[length:200%_auto] bg-clip-text text-transparent animate-shimmer pb-1">
                                Premium Finish.
                            </span>
                            {/* Electric Blue Neon Animation: Dark Blue -> Cyan -> Dark Blue */}
                            <span className="block bg-gradient-to-r from-[#0056b3] via-[#00d4ff] to-[#0056b3] bg-[length:200%_auto] bg-clip-text text-transparent animate-shimmer pb-1">
                                Ultimate Shine.
                            </span>
                        </h1>
                        {/* Subtext */}
                        <p className="text-text-gray max-w-2xl mx-auto text-lg md:text-xl font-light font-body mt-4 opacity-90 animate-[fadeIn_1.5s_ease-out_0.5s_both]">
                            Professional mobile detailing that restores your vehicle's showroom perfection.
                        </p>
                    </div>

                    {/* Services Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mt-auto">
                        <ServiceCard 
                            icon="stars" 
                            title="Full Detail Package" 
                            desc="Our signature service. Complete interior deep clean combined with a premium exterior hand wash." 
                            popular={true}
                        />
                        <ServiceCard 
                            icon="cleaning_services" 
                            title="Interior Only" 
                            desc="Deep vacuuming, leather conditioning, and surface wiping to make your cabin feel brand new." 
                        />
                         <ServiceCard 
                            icon="local_car_wash" 
                            title="Exterior Only" 
                            desc="Gentle hand wash, wheel cleaning, and spray wax application for a streak-free shine." 
                        />
                        <ServiceCard 
                            icon="add_circle" 
                            title="Custom Services" 
                            desc="Have specific needs? We offer tailored solutions for any vehicle condition." 
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};