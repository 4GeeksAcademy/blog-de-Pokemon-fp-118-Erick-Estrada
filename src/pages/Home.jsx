import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import Carousel from "../components/Carousel.jsx"
export const Home = () => {

	const { store, dispatch } = useGlobalReducer()

	return (
		<div className="container">
			<div className="overflow-x-auto d-flex gap-3 my-3">
				{store.pokemons?.map((el, index) => (
					<Carousel
					type={`/Details/${el.name}`}
					key={index}
						poke={el.name}
						sprite={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${index + 1}.png`}
					/>
				))}

			</div>

			<div className="overflow-x-auto d-flex gap-3 my-3">
				{store.items?.map((el, index) => (
					
					<Carousel
					type={`/item/${el.name}`}
					size={"w-50 d-flex mas"}
					key={index}
						poke={el.name}
						sprite={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${el.name}.png`}
					/>
				))}

			</div>
		</div>
	);
}; 