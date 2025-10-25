import Link from 'next/link';
import { IoSearchCircle } from 'react-icons/io5';

export default function NotFound() {
    return (
        <div className="p-8 flex flex-col items-center justify-center text-center">
            <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-2xl p-8">
                <IoSearchCircle size={80} className="text-purple-500 mx-auto mb-4" />
                <h2 className="text-4xl font-bold text-gray-800 mb-4">404 - No Encontrado</h2>
                <p className="text-gray-600 mb-8">
                    ¡Ups! El Pokémon o la página que buscas no ha sido descubierto todavía.
                </p>
                <Link
                    href="/pokemon"
                    className="inline-block bg-black hover:bg-purple-900 text-white font-bold py-3 px-6 rounded-lg transition"
                >
                    ← Volver al Pokédex
                </Link>
            </div>
        </div>
    );
}