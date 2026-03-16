import { useState, useEffect } from 'react';

const ServerClock = () => {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formatDateTime = (date) => {
        const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
        const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

        const dayName = days[date.getDay()];
        const dayOfMonth = date.getDate().toString().padStart(2, '0');
        const monthName = months[date.getMonth()];
        const year = date.getFullYear();

        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');
        const seconds = date.getSeconds().toString().padStart(2, '0');

        return `Hora del Servidor: ${dayName}, ${dayOfMonth} de ${monthName} de ${year} - ${hours}:${minutes}:${seconds}`;
    };

    return (
        <div className="absolute lg:relative bottom-4 left-0 w-full text-center text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-auto py-4">
            {formatDateTime(currentTime)}
        </div>
    );
};

export default ServerClock;
