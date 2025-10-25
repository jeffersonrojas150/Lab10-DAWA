import { Character, CharacterApiResponse } from "@/types/rickandmorty";
import Image from "next/image";
import Link from "next/link";
import { RiGenderlessLine, RiWomenLine, RiQuestionLine, RiUserLine } from "react-icons/ri";

interface CharacterPageProps {
    params: {
        id: string;
    };
}

async function getCharacter(id: string): Promise<Character> {
    const url = `https://rickandmortyapi.com/api/character/${id}`;
    console.log(`[Servidor] Intentando obtener datos de: ${url}`); // <-- Log 1: URL

    const res = await fetch(url, {
        next: { revalidate: 864000 },
        // Añadimos 'no-cache' temporalmente para asegurarnos de que no es un problema de caché
        cache: 'no-cache',
    });

    console.log(`[Servidor] Respuesta recibida con estado: ${res.status}`); // <-- Log 2: Estado

    if (!res.ok) {
        // Log 3: Mensaje de error si la respuesta no es OK
        console.error(`[Servidor] Error al obtener datos. Status: ${res.status}`);
        throw new Error(`No se pudo cargar el personaje. Status: ${res.status}`);
    }

    return res.json();
}

export async function generateStaticParams() {
    const res = await fetch("https://rickandmortyapi.com/api/character");
    const data: CharacterApiResponse = await res.json();

    return data.results.map((character) => ({
        id: character.id.toString(),
    }));
}

// Componente para mostrar la información en píldoras
const InfoPill = ({ label, value }: { label: string; value: string | undefined }) => {
    if (!value || value === "") return null;
    return (
        <div className="bg-gray-700/50 p-3 rounded-lg">
            <p className="text-sm text-green-300 font-semibold">{label}</p>
            <p className="text-lg text-white">{value}</p>
        </div>
    )
};

// Componente principal de la página de detalle
export default async function CharacterDetailPage(props: CharacterPageProps) {
    const params = await props.params;
    const character = await getCharacter(params.id);

    // Mapeo de íconos para el género
    const genderIcon = {
        'Male': <RiUserLine />,
        'Female': <RiWomenLine />,
        'Genderless': <RiGenderlessLine />,
        'unknown': <RiQuestionLine />,
    }[character.gender];

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-4xl mx-auto bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border-2 border-green-400/30">
                <div className="relative h-64 md:h-80 w-full">
                    <Image
                        src={character.image}
                        alt={character.name}
                        fill
                        style={{ objectFit: 'cover', objectPosition: 'top' }}
                        priority // Cargar esta imagen principal con alta prioridad
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-800 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-6">
                        <span className={`px-3 py-1 text-sm font-bold rounded-full ${character.status === 'Alive' ? 'bg-green-500' : character.status === 'Dead' ? 'bg-red-500' : 'bg-gray-500'} text-white`}>
                            {character.status}
                        </span>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-2 drop-shadow-lg">{character.name}</h1>
                    </div>
                </div>

                <div className="p-6">
                    <h2 className="text-2xl font-bold text-green-300 mb-4 border-b-2 border-green-400/20 pb-2">Detalles del Personaje</h2>
                    {/* Requisito cumplido: Mapear todos los campos posibles */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <InfoPill label="Especie" value={character.species} />
                        <InfoPill label="Tipo" value={character.type} />
                        <div className="bg-gray-700/50 p-3 rounded-lg flex items-center gap-2">
                            <div>
                                <p className="text-sm text-green-300 font-semibold">Género</p>
                                <p className="text-lg text-white">{character.gender}</p>
                            </div>
                            <span className="text-2xl text-green-300 ml-auto">{genderIcon}</span>
                        </div>
                        <InfoPill label="Origen" value={character.origin.name} />
                        <InfoPill label="Última Ubicación" value={character.location.name} />
                        <InfoPill label="Nº de Episodios" value={character.episode.length.toString()} />
                    </div>

                    <div className="mt-8 text-center">
                        <Link href="/rickandmorty" className="inline-block bg-green-400 hover:bg-green-500 text-gray-900 font-bold py-3 px-8 rounded-lg transition-transform duration-300 hover:scale-110">
                            ← Volver a la Lista
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}