import React from 'react';
import { Logo } from '../components/Logo';

export const Contact: React.FC = () => {
    return (
        <div className="bg-background-custom text-gray-200 min-h-screen flex flex-col justify-between pt-20">
            <main className="flex-grow container mx-auto px-6 py-20 text-center flex flex-col justify-center items-center">
                
                {/* Branding Check: Logo used in Hero/Main section with drop animation */}
                <div className="mb-10 animate-dropIn">
                    <div className="transform scale-110 origin-center">
                        <Logo size="xl" />
                    </div>
                </div>
                
                {/* H1 - font-display */}
                <h1 className="text-4xl md:text-6xl font-display font-black mb-6 uppercase tracking-tighter text-white">
                    Premium Finish.<br/>
                    <span className="text-primary">Ultimate Shine.</span>
                </h1>
                {/* Body Text - font-body (default) */}
                <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-16 font-light font-body">
                    Experience the pinnacle of automotive care. MC CAR Detailing brings showroom perfection directly to your driveway.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl w-full font-body">
                     <div className="bg-card-dark p-8 rounded-2xl border border-gray-800 flex flex-col items-center">
                        <span className="material-symbols-outlined text-primary text-4xl mb-4">location_on</span>
                        {/* H3 equivalent - font-body (FM Bolyar) by default inheritance or explicit class */}
                        <h3 className="text-white font-bold mb-2 font-body">Service Area</h3>
                        <p className="text-sm text-gray-400">Dallas–Fort Worth Metroplex & Little Elm</p>
                     </div>
                     <div className="bg-card-dark p-8 rounded-2xl border border-gray-800 flex flex-col items-center">
                        <span className="material-symbols-outlined text-primary text-4xl mb-4">call</span>
                        <h3 className="text-white font-bold mb-2 font-body">Phone</h3>
                        <p className="text-sm text-gray-400">214-428-5223</p>
                     </div>
                     <div className="bg-card-dark p-8 rounded-2xl border border-gray-800 flex flex-col items-center">
                        <span className="material-symbols-outlined text-primary text-4xl mb-4">mail</span>
                        <h3 className="text-white font-bold mb-2 font-body">Email</h3>
                        <p className="text-sm text-gray-400">info@mccardetailing.com</p>
                     </div>
                </div>
            </main>

            <section className="bg-surface-dark py-20 px-6 border-t border-gray-900">
                <div className="container mx-auto max-w-4xl text-center">
                    {/* H2 - font-display */}
                    <h2 className="text-2xl font-display font-bold mb-10 uppercase tracking-wide text-white">Follow Our Work</h2>
                    <div className="flex justify-center gap-8 flex-wrap">
                        {/* Facebook */}
                        <a className="group transition-transform hover:-translate-y-2 duration-300 cursor-pointer" href="https://www.facebook.com/share/187HCkWmTM/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                            <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 shadow-lg">
                                <svg className="w-7 h-7 text-white group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385h-3.047v-3.47h3.047v-2.641c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953h-1.513c-1.491 0-1.956.925-1.956 1.874v2.249h3.328l-.532 3.47h-2.796v8.385c5.737-.9 10.125-5.864 10.125-11.854z" />
                                </svg>
                            </div>
                        </a>

                        {/* Instagram */}
                        <a className="group transition-transform hover:-translate-y-2 duration-300 cursor-pointer" href="https://www.instagram.com/mc.cardetailing_?igsh=MThuNGFtNnFydDFncw==" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 shadow-lg">
                                <svg className="w-7 h-7 text-white group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.451 2.53c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </a>

                        {/* TikTok */}
                        <a className="group transition-transform hover:-translate-y-2 duration-300 cursor-pointer" href="#" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                            <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 shadow-lg">
                                <svg className="w-7 h-7 text-white group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v6.16c0 2.52-1.12 4.84-2.9 6.24-1.72 1.36-4.03 1.86-6.16 1.31-2.14-.55-3.88-2-4.66-4.08-.78-2.09-.41-4.42 1.01-6.17 1.41-1.74 3.73-2.61 5.95-2.21v4.06c-1.02-.31-2.18.05-2.9.89-.72.83-.8 2.08-.18 2.99.63.91 1.88 1.25 2.91.76.95-.45 1.55-1.43 1.55-2.48V.02h1.29z"/>
                                </svg>
                            </div>
                        </a>

                        {/* X / Twitter */}
                        <a className="group transition-transform hover:-translate-y-2 duration-300 cursor-pointer" href="#" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
                            <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 shadow-lg">
                                <svg className="w-7 h-7 text-white group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>
                                </svg>
                            </div>
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};