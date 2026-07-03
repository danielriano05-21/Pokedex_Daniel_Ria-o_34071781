interface SearchProps {
    search: string;
    setSearch: React.Dispatch<React.SetStateAction<string>>;
}

function Search({ search, setSearch }: SearchProps) {
    return (
        <div className="row mb-4">
            <div className="col-md-6 mx-auto">
                <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder="Buscar Pokémon..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
        </div>
    );
}

export default Search;