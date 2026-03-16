import React from 'react';
import ServerClock from './components/ServerClock';
import LoginForm from './components/LoginForm';
import NewsShowcase from './components/NewsShowcase';
import ChatbotWidget from '../../components/ChatbotWidget';
import universidad_oriente_anzoategui from '../../assets/universidad_oriente_anzoategui.jpg';
import logoUDO from '../../assets/logo_udo.png';

// Import de Logos u otros assets cuando estén disponibles
const LogoUDO = () => (
    <img
        src={logoUDO}
        alt="Logo Universidad de Oriente"
        className="h-16 md:h-20 w-auto mb-6 object-contain"
    />
);

const LogoSICEUDO = () => (
    <div className="h-10 px-4 bg-slate-800 rounded flex items-center justify-center text-white font-bold ml-4 shadow-md tracking-wider">
        SICEUDO
    </div>
);

// Placeholder para ThemeToggle
const ThemeToggle = () => (
    <button className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors">
        <span className="sr-only">Toggle Theme</span>
        🌙
    </button>
);

const PublicSplitLayout = () => {
    return (
        <div className="min-h-screen flex flex-col lg:flex-row w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
            {/* Panel Izquierdo (Auth) */}
            <div className="w-full lg:w-[35%] min-h-[100dvh] lg:min-h-screen bg-white dark:bg-slate-950 flex flex-col relative shadow-2xl lg:shadow-[10px_0_30px_-15px_rgba(0,0,0,0.3)] z-10 p-6 lg:p-10">

                {/* Header (Top) */}
                <div className="flex justify-between items-center w-full mb-8">
                    <div className="flex items-center">
                        <LogoUDO />
                        <LogoSICEUDO />
                    </div>
                    <ThemeToggle />
                </div>

                {/* Form Container (Center) */}
                <div className="flex-1 flex flex-col justify-center max-w-sm w-full mx-auto">
                    <LoginForm />
                </div>

                {/* Footer (Bottom) */}
                <ServerClock />
            </div>

            {/* Panel Derecho (Noticias) */}
            <div className="w-full lg:flex-1 relative min-h-[100dvh] lg:min-h-screen flex flex-col">
                {/* Background Image Placeholder */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${universidad_oriente_anzoategui})` }}
                />

                {/* Superposición Oscura (Gradient) */}
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-tr from-slate-950/95 via-slate-900/80 to-transparent" />

                {/* Contenido (Noticias) */}
                <div className="relative z-10 w-full h-full flex flex-col p-6 lg:p-12 pb-24 lg:pb-12 text-white">

                    {/* Hero Text */}
                    <div className="mb-12 mt-10 lg:mt-20">
                        <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight mb-4 drop-shadow-lg">
                            Bienvenido a <span className="text-blue-400">SICEUDO</span>
                        </h1>
                        <p className="text-lg lg:text-xl text-slate-300 max-w-2xl font-light">
                            Sistema de Control de Estudios de la Universidad de Oriente.
                            Innovación y excelencia académica a tu alcance.
                        </p>
                    </div>

                    {/* Cartelera Container */}
                    <div className="flex-1 w-full max-w-5xl mx-auto flex flex-col justify-end lg:justify-center mt-8">
                        <NewsShowcase />
                    </div>
                </div>
            </div>
            <ChatbotWidget />
        </div>
    );
};

export default PublicSplitLayout;
