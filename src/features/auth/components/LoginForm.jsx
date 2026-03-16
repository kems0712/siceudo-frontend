import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // <-- 1. IMPORTACIÓN AGREGADA
import { User, Lock, Eye, EyeOff } from 'lucide-react';

const LoginForm = () => {
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate(); // <-- 2. INICIALIZACIÓN AGREGADA

    const handleSubmit = (e) => {
        e.preventDefault();
        // Lógica de autenticación aquí (futura conexión a BD)

        // 3. REDIRECCIÓN AGREGADA
        navigate('/estudiante/inicio');
    };

    return (
        <form onSubmit={handleSubmit} className="w-full flex flex-col space-y-6">
            <div className="text-center md:text-left mb-4">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Iniciar Sesión
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                    Sistema de Control de Estudios
                </p>
            </div>

            {/* Input Cédula / Usuario */}
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-slate-400" />
                </div>
                <input
                    type="text"
                    id="username"
                    name="username"
                    className="block w-full pl-10 pr-3 py-3 border border-slate-300 dark:border-slate-700 rounded-lg 
                               focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                               bg-white dark:bg-slate-900 text-slate-900 dark:text-white
                               placeholder-slate-400 transition-all duration-200"
                    placeholder="Cédula / Usuario"
                    required
                />
            </div>

            {/* Input Contraseña */}
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    className="block w-full pl-10 pr-12 py-3 border border-slate-300 dark:border-slate-700 rounded-lg 
                               focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                               bg-white dark:bg-slate-900 text-slate-900 dark:text-white
                               placeholder-slate-400 transition-all duration-200"
                    placeholder="Contraseña"
                    required
                />

                {/* Toggle Password Visibility */}
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 focus:outline-none"
                    aria-label={showPassword ? "Ocultar Contraseña" : "Ver Contraseña"}
                >
                    {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                    ) : (
                        <Eye className="h-5 w-5" />
                    )}
                </button>
            </div>

            {/* Olvidó Contraseña */}
            <div className="flex items-center justify-end">
                <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 transition-colors">
                    ¿Olvidó su contraseña?
                </a>
            </div>

            {/* Botón Ingresar */}
            <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-400 hover:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-300"
            >
                Ingresar
            </button>

            {/* 🚨 REGLA DE NEGOCIO ESTRICTA: Sin links o botones de registro aquí */}
        </form>
    );
};

export default LoginForm;