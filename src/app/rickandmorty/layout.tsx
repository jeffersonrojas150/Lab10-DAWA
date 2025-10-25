import { ReactNode } from "react";
import { Metadata } from "next";
import { RiFlaskLine, RiSearchLine } from "react-icons/ri";
import Link from "next/link";

// Metadata para SEO
export const metadata: Metadata = {
    title: "Rick and Morty Fan App",
    description: "Explora el universo de Rick and Morty",
};

interface RickAndMortyLayoutProps {
    children: ReactNode;
}

export default function RickAndMortyLayout({ children }: RickAndMortyLayoutProps) {
    return (
        <div className="min-h-screen bg-gray-900 text-white font-mono" style={{
            backgroundImage: `radial-gradient(circle, rgba(31,41,55,0.9) 0%, rgba(17,24,39,1) 100%)`
        }}>
            {/* Barra de Navegación */}
            <nav className="bg-green-400 bg-opacity-10 backdrop-blur-md sticky top-0 z-50 border-b border-green-400/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo o Título Principal */}
                        <div className="flex-shrink-0">
                            <Link
                                href="/rickandmorty"
                                className="text-2xl font-bold text-green-300 hover:text-white transition-colors duration-300 flex items-center gap-2"
                            >
                                <RiFlaskLine size={30} /> Rick & Morty App
                            </Link>
                        </div>

                        {/* Enlaces de Navegación */}
                        <div className="flex items-center space-x-4">
                            <Link
                                href="/rickandmorty"
                                className="text-gray-300 hover:bg-green-500/20 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition"
                            >
                                Personajes
                            </Link>
                            <Link
                                href="/rickandmorty/search"
                                className="text-gray-300 hover:bg-green-500/20 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition flex items-center gap-1"
                            >
                                <RiSearchLine /> Búsqueda
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Contenido de la página actual */}
            <main>
                {children}
            </main>
        </div>
    );
}