import Link from "next/link";
import Image from "next/image";
import { Character, CharacterApiResponse } from "@/types/rickandmorty";

async function getCharacters(): Promise<Character[]> {
    const res = await fetch("https://rickandmortyapi.com/api/character", {
        next: { revalidate: 86400 },
    });

    if (!res.ok) {
        throw new Error("Error al cargar los personajes");
    }

    const data: CharacterApiResponse = await res.json();
    return data.results;
}

const StatusIndicator = ({ status }: { status: string }) => {
    const colorClass = {
        Alive: "bg-green-500",
        Dead: "bg-red-500",
        unknown: "bg-gray-500",
    }[status];
    return <span className={`w-3 h-3 ${colorClass} rounded-full`}></span>;
};


export default async function CharactersPage() {
    const characters = await getCharacters();

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl sm:text-4xl font-bold text-green-300 mb-8 text-center drop-shadow-[0_2px_2px_rgba(0,255,0,0.5)]">
                    Lista de Personajes (SSG)
                </h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {characters.map((character) => (
                        <Link
                            href={`/rickandmorty/${character.id}`}
                            key={character.id}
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
                                <div className="absolute top-2 left-2 bg-gray-900/80 px-2 py-1 rounded-md text-xs">
                                    {character.species}
                                </div>
                            </div>
                            <div className="p-4">
                                <h2 className="font-bold text-lg text-white group-hover:text-green-300 transition-colors">
                                    {character.name}
                                </h2>
                                <div className="flex items-center gap-2 mt-2 text-sm text-gray-400">
                                    <StatusIndicator status={character.status} />
                                    {character.status}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}