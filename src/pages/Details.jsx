import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export const Details = () => {
    const { poke } = useParams();
    const [data, setData] = useState("");
    const [cryUrl, setCryUrl] = useState("");
   

    useEffect(() => {
        fetch(`https://pokeapi.co/api/v2/pokemon/${poke.toLowerCase()}`)
            .then(res => res.json())
            .then(json => {
                setData(json);
                setCryUrl(`https://play.pokemonshowdown.com/audio/cries/${poke.toLowerCase()}.mp3`);
            })
            .catch(err => console.error("Error fetching Pokémon:", err));
    }, [poke]);

    if (!data) return <p className="text-center my-5">Loading {poke} data...</p>;

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-6 text-center info">
                    <h2 className="text-capitalize">{data.name}</h2>
                    <img src={data.sprites.front_default} alt={data.name} className="img-fluid w-50 mb-3" />

                    <audio controls src={cryUrl} className="mb-3">
                        Your browser does not support audio.
                    </audio>

                    <p><strong>Type:</strong> {data.types.map(t => t.type.name).join(", ")}</p>
                    <p><strong>Abilities:</strong> {data.abilities.map(a => a.ability.name).join(", ")}</p>
                    <p>
                        <strong>Games:</strong>
                        {data.game_indices.map(el => el.version.name).join(", ")}
                    </p>

                </div>
                <div className="col-md-6">
                    <h4>Stats:</h4>
                    <ul className="list-group mb-3">
                        {data.stats.map((stat, index) => (
                            <li key={index} className="list-group-item">
                                {stat.stat.name}: {stat.base_stat}
                            </li>
                        ))}
                    </ul>
                    <h4>Attacks that he learns</h4>
                    <ul className="list-group">
                        {data.moves.slice(0, 10).map((m, index) => (
                            <li key={index} className="list-group-item">
                                {m.move.name}
                            </li>
                        ))}
                    </ul>


                </div>
            </div>
        </div>
    );
};
