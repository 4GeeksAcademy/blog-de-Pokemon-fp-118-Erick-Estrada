import React, { useState } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";



const Carousel = ({ poke, sprite,size,type }) => {


    const [likes, setLikes] = useState(false)
    const { store, dispatch } = useGlobalReducer()
    const onLikes = store.favorite.includes(poke)


    const handelClick = () => {
        setLikes(!onLikes)
        if (!onLikes) {
            return dispatch({ type: 'favorite', payload: poke })

        }
        else { return dispatch({ type: 'unfav', payload: poke }) }
    }

    return (

        <div className="card rem cao">
            <h1 className="card-title mx-auto">{poke}</h1>
            <div className="card-body">
                <img src={sprite} className={`card-img-top ${size || ''}`} alt="..." />
                <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                <Link className="btn btn-success" to={`${type}`}>
                details
                </Link>
                <span onClick={handelClick} className="mx-4 fs-4">
                    {onLikes ?
                        <i className="fa-solid fa-heart"></i>
                        :
                        <i className="fa-regular fa-heart"></i>
                    }
                </span>

            </div>
        </div>

    )
}

export default Carousel