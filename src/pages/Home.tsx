import { useEffect, useState } from "react";
import { getPokemons } from "../services/pokemonService";
import Search from "../components/Search";
import PokemonCard from "../components/PokemonCard";


interface Pokemon {
    id: number;
    name: string;
    image: string;
    type: string;
}

function Home() {

    const [pokemons, setPokemons] = useState<Pokemon[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadPokemon();
    }, []);

    const loadPokemon = async () => {
        const data = await getPokemons();
        setPokemons(data);
        setLoading(false);
    };

    if (loading) {
        return <h2>Cargando pokemons...</h2>;
    }

    const filteredPokemons = pokemons.filter((pokemon) =>
        pokemon.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container mt-4">

            <h1>🎮 Pokédex</h1>

            <Search search={search} setSearch={setSearch} />

            <div className="row">

                {filteredPokemons.map((pokemon) => (

                    <div className="col-md-3" key={pokemon.id}>

                        <PokemonCard
                            id={pokemon.id}   
                            name={pokemon.name}
                            image={pokemon.image}
                            type={pokemon.type}
                        />

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Home;