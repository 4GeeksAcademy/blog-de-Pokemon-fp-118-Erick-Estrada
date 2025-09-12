import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {

	const { store, dispatch } = useGlobalReducer()


	return (
		<nav className="navbar navbar-light bg-danger fs-bold">
			<div className="container">
				<Link to="/" className="noline">
					<span className="navbar-brand mb-0 h1 m-2">PokePost</span>
					<img src="https://img.icons8.com/?size=512w&id=4N8mnMMAN8lV&format=png" alt="dex" className="icon-img " />
				</Link>
				<div className="dropdown">

					<button
						className="btn btn-light dropdown-toggle "
						type="button"
						data-bs-toggle="dropdown"
						aria-expanded="false">

						Favorites <span className="badge bg-secondary ms-2">{store.likes}</span>
					</button>
					<ul className="dropdown-menu dropdown-menu-end">
						{store.favorite?.length > 0 ? (
							store.favorite.map((el, index) => (
								<li key={index} className="dropdown-item extra">
									{el}
									<span className="fa-solid fa-heart-crack my-2" onClick={() => dispatch({ type: 'unfav', payload: el })}
									></span></li>
							))
						) : (
							<li className="dropdown-item text-muted">No favorites yet <span className="fa-regular fa-face-frown"></span></li>
						)}

					</ul>
				</div>
			</div>
		</nav>
	);
};