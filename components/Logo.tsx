import React, { useState, useEffect } from 'react';

// --- CONFIGURACIÓN DE LOGOS ---
// LOGO_MAIN: Usado en Footer, Páginas (Hero), Contacto, etc.
// Se ha actualizado para usar el mismo logo que el Header por petición del usuario.
const LOGO_MAIN_ID = "1SP46cZks_yiQb-NncLkATtsKzRpwljku";

// LOGO_HEADER: Usado específicamente en la barra de navegación superior.
const LOGO_HEADER_ID = "1SP46cZks_yiQb-NncLkATtsKzRpwljku";

interface LogoProps {
    className?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    variant?: 'default' | 'header'; // Nueva propiedad para distinguir el logo del header
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md', variant = 'default' }) => {
    const [imageError, setImageError] = useState(false);

    // Seleccionar el ID de la imagen basado en la variante
    const activeId = variant === 'header' ? LOGO_HEADER_ID : LOGO_MAIN_ID;

    // Usar el logo local que el usuario proporcionará
    const logoUrl = '/logo.png';

    // Si cambia la variante, reseteamos el posible error de carga anterior
    useEffect(() => {
        setImageError(false);
    }, [variant]);

    // Height classes to maintain aspect ratio and visibility
    const sizeClasses = {
        sm: 'h-8',   // Footer / Mobile
        md: 'h-20 md:h-28',  // Header (Increased from h-16/h-20)
        lg: 'h-24',  // Hero sections
        xl: 'h-32',  // Large display
        '2xl': 'h-52 md:h-80', // Hero banner (Increased significantly from h-40/h-56)
    };

    // Si hay una URL definida y no ha ocurrido un error de carga, mostramos la imagen
    if (logoUrl && !imageError) {
        return (
            <div className={`${sizeClasses[size]} w-auto inline-flex items-center select-none ${className}`}>
                <img
                    key={logoUrl} // Forzar re-render si cambia la URL
                    src={logoUrl}
                    alt="MC CAR Detailing"
                    className="h-full w-auto object-contain"
                    onError={() => {
                        console.warn(`Fallo al cargar el logo externo (${variant}). Mostrando fallback SVG.`);
                        setImageError(true);
                    }}
                />
            </div>
        );
    }

    // Fallback: Logo SVG diseñado en código (Car + Text)
    return (
        <div className={`${sizeClasses[size]} w-auto inline-flex items-center select-none ${className}`}>
            <svg
                viewBox="0 0 350 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-full w-auto"
                aria-label="MC CAR Detailing Logo"
            >
                {/* --- DEFINITIONS --- */}
                <defs>
                    <linearGradient id="carBodyGradient" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#007BFF" />
                        <stop offset="50%" stopColor="#0056b3" />
                        <stop offset="100%" stopColor="#001F3F" />
                    </linearGradient>
                    <linearGradient id="textGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="100%" stopColor="#E2E8F0" />
                    </linearGradient>
                </defs>

                {/* --- CAR ILLUSTRATION (Left) --- */}
                <g transform="translate(10, 20)">
                    {/* Stars/Sparkles */}
                    <path d="M40 -5 L43 2 L50 4 L43 6 L40 13 L37 6 L30 4 L37 2 Z" fill="#007BFF" className="animate-pulse" />
                    <path d="M65 -10 L67 -4 L73 -2 L67 0 L65 6 L63 0 L57 -2 L63 -4 Z" fill="#60A5FA" />
                    <path d="M85 0 L87 4 L92 5 L87 6 L85 10 L83 6 L78 5 L83 4 Z" fill="#007BFF" opacity="0.8" />

                    {/* Car Body - Sporty Silhouette */}
                    {/* Main Body */}
                    <path d="M10 45 Q 15 35, 40 32 Q 70 28, 90 30 Q 110 32, 125 38 Q 135 42, 138 45 C 140 48, 140 52, 138 55 L 135 60 L 25 60 L 20 58 C 15 55, 10 50, 10 45 Z" fill="url(#carBodyGradient)" stroke="#004ba0" strokeWidth="1" />

                    {/* Cabin/Roof */}
                    <path d="M40 32 L 55 20 H 90 L 110 32" fill="#1e293b" stroke="#007BFF" strokeWidth="1.5" />

                    {/* Headlight */}
                    <path d="M125 42 Q 130 43, 135 44 L 133 47 Z" fill="#60A5FA" />

                    {/* Wheels */}
                    <g>
                        <circle cx="35" cy="60" r="10" fill="#0F172A" stroke="#94A3B8" strokeWidth="2" />
                        <circle cx="35" cy="60" r="6" fill="#1E293B" />
                        <path d="M35 54 L35 66 M29 60 L41 60" stroke="#007BFF" strokeWidth="1" />
                    </g>
                    <g>
                        <circle cx="115" cy="60" r="10" fill="#0F172A" stroke="#94A3B8" strokeWidth="2" />
                        <circle cx="115" cy="60" r="6" fill="#1E293B" />
                        <path d="M115 54 L115 66 M109 60 L121 60" stroke="#007BFF" strokeWidth="1" />
                    </g>
                </g>

                {/* --- LOGO TEXT (Right) --- */}
                {/* MC CAR */}
                <text x="160" y="65" fontFamily="'Joyride Ext', 'Orbitron', sans-serif" fontWeight="900" fontSize="42" fill="url(#textGradient)" style={{ filter: 'drop-shadow(2px 2px 0px rgba(0,0,0,0.5))' }}>
                    MC CAR
                </text>

                {/* DETAILING */}
                <text x="162" y="90" fontFamily="'Joyride Ext', 'Orbitron', sans-serif" fontWeight="700" fontSize="16" fill="#3B82F6" letterSpacing="0.3em">
                    DETAILING
                </text>
            </svg>
        </div>
    );
};