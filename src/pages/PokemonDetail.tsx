import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_URL = "https://pokeapi.co/api/v2";

function PokemonDetail() {

    const { id } = useParams();
    const [pokemon, setPokemon] = useState<any>(null);

    useEffect(() => {

        const getPokemon = async () => {

            const response = await fetch(`${API_URL}/pokemon/${id}`);
            const data = await response.json();

            setPokemon(data);
        };

        getPokemon();

    }, [id]);

    if (!pokemon) return <h2>Cargando...</h2>;

    return (
        <div className="container mt-4">

            <Link to="/">Volver</Link>

            <h1>{pokemon.name}</h1>
            
            <img
    src={
        pokemon.sprites.versions["generation-v"]["black-white"].front_default
        || pokemon.sprites.front_default
    }
    width={250}
/>
 
            <p>Tipo: {pokemon.types.map((t: any) => t.type.name).join(", ")}</p>

            <p>Altura: {pokemon.height}</p>

            <p>Peso: {pokemon.weight}</p>

            {pokemon.stats.map((stat: any) => (
                <p key={stat.stat.name}>
                    {stat.stat.name}: {stat.base_stat}
                </p>
            ))}

        </div>
    );
}

export default PokemonDetail;