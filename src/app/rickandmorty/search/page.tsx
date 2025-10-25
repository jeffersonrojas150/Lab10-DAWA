'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Character, CharacterApiResponse } from '@/types/rickandmorty';
import { RiLoader4Line } from 'react-icons/ri';

const CharacterCard = ({ character }: { character: Character }) => (
    <Link
        href={`/rickandmorty/${character.id}`}
        className="group block bg-gray-800/50 rounded-lg overflow-hidden shadow-lg hover:shadow-green-400/30 hover:scale-105 transition-all duration-300 border border-transparent hover:border-green-400"
    >
        <div className="relative">
            <Image
                src={character.image}
                alt={character.name}
                width={300}
                height={300}
                className="w-full h-auto object-cover"
                priority={false}
            />
        </div>
        <div className="p-4">
            <h2 className="font-bold text-lg text-white group-hover:text-green-300 transition-colors">
                {character.name}
            </h2>
        </div>
    </Link>
);

export default function SearchPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [typeTerm, setTypeTerm] = useState('');
    const [status, setStatus] = useState('');
    const [gender, setGender] = useState('');

    const [results, setResults] = useState<Character[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCharacters = async () => {
            setIsLoading(true);
            setError(null);

            const params = new URLSearchParams();
            if (searchTerm) params.append('name', searchTerm);
            if (typeTerm) params.append('type', typeTerm);
            if (status) params.append('status', status);
            if (gender) params.append('gender', gender);

            try {
                const res = await fetch(`https://rickandmortyapi.com/api/character/?${params.toString()}`);

                if (!res.ok) {
                    if (res.status === 404) {
                        setResults([]);
                    } else {
                        throw new Error('La búsqueda falló. ¡Inténtalo de nuevo!');
                    }
                } else {
                    const data: CharacterApiResponse = await res.json();
                    setResults(data.results);
                }
            } catch (err: any) {
                setError(err.message);
                setResults([]);
            } finally {
                setIsLoading(false);
            }
        };

        if (searchTerm || typeTerm || status || gender) {
            fetchCharacters();
        } else {
            setResults([]);
        }
    }, [searchTerm, typeTerm, status, gender]);

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl sm:text-4xl font-bold text-green-300 mb-8 text-center drop-shadow-[0_2px_2px_rgba(0,255,0,0.5)]">
                    Búsqueda de Personajes (CSR)
                </h1>

                {/* Formulario de Filtros */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 p-4 bg-gray-800/50 rounded-lg">
                    <input
                        type="text"
                        placeholder="Buscar por nombre..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-gray-900 border-2 border-gray-700 rounded-md p-2 focus:border-green-400 focus:outline-none"
                    />
                    <input
                        type="text"
                        placeholder="Buscar por tipo..."
                        value={typeTerm}
                        onChange={(e) => setTypeTerm(e.target.value)}
                        className="bg-gray-900 border-2 border-gray-700 rounded-md p-2 focus:border-green-400 focus:outline-none"
                    />
                    <select value={status} onChange={(e) => setStatus(e.target.value)} className="bg-gray-900 border-2 border-gray-700 rounded-md p-2 focus:border-green-400 focus:outline-none">
                        <option value="">Estado (todos)</option>
                        <option value="alive">Vivo</option>
                        <option value="dead">Muerto</option>
                        <option value="unknown">Desconocido</option>
                    </select>
                    <select value={gender} onChange={(e) => setGender(e.target.value)} className="bg-gray-900 border-2 border-gray-700 rounded-md p-2 focus:border-green-400 focus:outline-none">
                        <option value="">Género (todos)</option>
                        <option value="female">Femenino</option>
                        <option value="male">Masculino</option>
                        <option value="genderless">Sin género</option>
                        <option value="unknown">Desconocido</option>
                    </select>
                </div>

                {/* Resultados */}
                <div>
                    {isLoading && (
                        <div className="flex justify-center items-center p-16">
                            <RiLoader4Line className="animate-spin text-green-400 text-6xl" />
                        </div>
                    )}
                    {error && <p className="text-center text-red-400 text-xl">{error}</p>}
                    {!isLoading && !error && results.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {results.map((char) => <CharacterCard key={char.id} character={char} />)}
                        </div>
                    )}
                    {!isLoading && !error && results.length === 0 && (searchTerm || typeTerm || status || gender) && (
                        <p className="text-center text-gray-400 text-xl">No se encontraron personajes con esos filtros.</p>
                    )}
                </div>
            </div>
        </div>
    );
}