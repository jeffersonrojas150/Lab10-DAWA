'use client';

import { useEffect } from 'react';
import { IoWarning } from 'react-icons/io5';

interface ErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function PokemonError({ error, reset }: ErrorProps) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="p-8 flex flex-col items-center justify-center text-center">
            <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-2xl p-8">
                <IoWarning size={60} className="text-red-500 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-gray-800 mb-4">¡Algo salió mal!</h2>
                <p className="text-gray-600 mb-6">
                    Ocurrió un error al cargar los datos. Por favor, intenta de nuevo.
                </p>
                <p className="text-sm text-gray-500 bg-gray-100 p-2 rounded mb-6">
                    Detalle del error: {error.message}
                </p>
                <button
                    onClick={
                        () => reset()
                    }
                    className="bg-purple-600 hover:bg-purple-800 text-white font-bold py-3 px-6 rounded-lg transition"
                >
                    Intentar de nuevo
                </button>
            </div>
        </div>
    );
}