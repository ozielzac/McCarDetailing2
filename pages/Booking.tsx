import React from 'react';
import { Logo } from '../components/Logo';
import { useForm, ValidationError } from '@formspree/react';

export const Booking: React.FC = () => {
    const [state, handleSubmit] = useForm('xbdwjyke');

    return (
        <div className="bg-[#050509] font-body text-white min-h-screen">
            <div className="relative overflow-hidden bg-[#021B44]">
                <div className="absolute inset-0">
                    <img 
                        alt="Luxury car being detailed" 
                        className="w-full h-full object-cover opacity-20" 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBanUxwhiiO03M5Ezr6XoW8tYBhqkcKXfNl7-P9HKJCJfajDdA5AyqCURJew4Rvqwx52OoQlJ9sCnl5mGkwIlfGhzhdVyO1Vyyn2Q1XbtYCEZUeKWdqzHO9tTgL5aUO8AtXvqIPATo09Nw82Kf9KPe8Vqjecjgl9XcdtjmBZRr0foVL4kKJmR-M0k7Lk12aIZcCQOWZLpNow65g8KEzLwWExBfMMGxjyFk5wHXH-muPhp0rUdfYC2Nvsf0BUcDEivHxMG-z1Y4x_1Hl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#021B44] via-[#021B44]/90 to-transparent"></div>
                </div>
                <div className="relative max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8 flex flex-col justify-center min-h-[350px]">
                    <div className="mb-6 animate-dropIn">
                         <Logo size="lg" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                        Premium Care for <br/><span className="text-primary">Your Masterpiece</span>
                    </h1>
                    <p className="mt-4 max-w-xl text-xl text-gray-300 font-light">
                        Fill out the form below to schedule your appointment. We bring the showroom shine to you.
                    </p>
                </div>
            </div>
            
            <section className="py-16 md:py-24 bg-[#050509] relative" id="booking">
                <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
                
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-12">
                        <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">Reservations</span>
                        <h2 className="text-3xl font-display font-bold text-white sm:text-4xl">
                            Secure Your Slot
                        </h2>
                    </div>

                    <div className="bg-[#15181E] rounded-2xl shadow-xl overflow-hidden border border-gray-800">
                        <div className="p-8 md:p-10">
                            {state.succeeded ? (
                                <div className="text-center py-12 animate-dropIn">
                                    <span className="material-symbols-outlined text-green-400 text-6xl mb-4">check_circle</span>
                                    <h3 className="text-2xl font-bold text-white mb-2">Request Received!</h3>
                                    <p className="text-gray-300">Thank you for choosing MC CAR Detailing. We will be in touch shortly to confirm your appointment.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="block text-sm font-semibold text-gray-300" htmlFor="name">Full Name</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <span className="material-symbols-outlined text-gray-500 text-lg">person</span>
                                            </div>
                                            <input className="pl-10 block w-full rounded-lg border border-gray-700 bg-gray-900/50 text-white focus:ring-primary focus:border-primary sm:text-sm py-3 placeholder-gray-500" id="name" name="name" placeholder="John Doe" required type="text"/>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-sm font-semibold text-gray-300" htmlFor="phone">Phone Number</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <span className="material-symbols-outlined text-gray-500 text-lg">phone</span>
                                            </div>
                                            <input className="pl-10 block w-full rounded-lg border border-gray-700 bg-gray-900/50 text-white focus:ring-primary focus:border-primary sm:text-sm py-3 placeholder-gray-500" id="phone" name="phone" placeholder="214-428-5223" required type="tel"/>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-sm font-semibold text-gray-300" htmlFor="email">Email Address</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <span className="material-symbols-outlined text-gray-500 text-lg">mail</span>
                                            </div>
                                            <input className="pl-10 block w-full rounded-lg border border-gray-700 bg-gray-900/50 text-white focus:ring-primary focus:border-primary sm:text-sm py-3 placeholder-gray-500" id="email" name="email" placeholder="you@example.com" required type="email"/>
                                            <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-500 text-xs absolute -bottom-5" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-sm font-semibold text-gray-300" htmlFor="location">Service Location</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <span className="material-symbols-outlined text-gray-500 text-lg">location_on</span>
                                            </div>
                                            <input className="pl-10 block w-full rounded-lg border border-gray-700 bg-gray-900/50 text-white focus:ring-primary focus:border-primary sm:text-sm py-3 placeholder-gray-500" id="location" name="location" placeholder="123 Main St, City, Zip" required type="text"/>
                                        </div>
                                    </div>
                                </div>

                                <div className="h-px bg-gray-800 my-6"></div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="block text-sm font-semibold text-gray-300" htmlFor="vehicle">Vehicle Details</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <span className="material-symbols-outlined text-gray-500 text-lg">directions_car</span>
                                            </div>
                                            <input className="pl-10 block w-full rounded-lg border border-gray-700 bg-gray-900/50 text-white focus:ring-primary focus:border-primary sm:text-sm py-3 placeholder-gray-500" id="vehicle" name="vehicle" placeholder="e.g. 2023 Tesla Model S Plaid" required type="text"/>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-sm font-semibold text-gray-300" htmlFor="service">Service Required</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <span className="material-symbols-outlined text-gray-500 text-lg">build</span>
                                            </div>
                                            <select className="pl-10 block w-full rounded-lg border border-gray-700 bg-gray-900/50 text-white focus:ring-primary focus:border-primary sm:text-sm py-3 pr-10 appearance-none" id="service" name="service">
                                                <option>Full Detail (Small Car - $110)</option>
                                                <option>Full Detail (Large Car - $130)</option>
                                                <option>Interior Only (Small Car - $70)</option>
                                                <option>Interior Only (Large Car - $80)</option>
                                                <option>Exterior Only (Small Car - $70)</option>
                                                <option>Exterior Only (Large Car - $80)</option>
                                                <option>Custom Service / Other</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-sm font-semibold text-gray-300" htmlFor="datetime">Preferred Date & Time</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <span className="material-symbols-outlined text-gray-500 text-lg">event</span>
                                            </div>
                                            <input className="pl-10 block w-full rounded-lg border border-gray-700 bg-gray-900/50 text-white focus:ring-primary focus:border-primary sm:text-sm py-3 placeholder-gray-500 scheme-dark" id="datetime" name="datetime" type="datetime-local"/>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-300" htmlFor="notes">Additional Notes</label>
                                    <textarea className="block w-full rounded-lg border border-gray-700 bg-gray-900/50 text-white focus:ring-primary focus:border-primary sm:text-sm p-3 placeholder-gray-500" id="notes" name="notes" placeholder="Any specific concerns or requests?" rows={3}></textarea>
                                </div>

                                <div className="pt-4">
                                    <button className="w-full flex justify-center py-4 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-primary hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all transform hover:-translate-y-1 shadow-lg shadow-primary/40 uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none" type="submit" disabled={state.submitting}>
                                        {state.submitting ? 'Submitting...' : 'Submit Request'}
                                    </button>
                                    <p className="mt-4 text-center text-xs text-gray-500">
                                        We will contact you to confirm your appointment.
                                    </p>
                                </div>
                            </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};