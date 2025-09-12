const pokeApiServices = {}
const url = 'https://pokeapi.co/api/v2'

///obtener pokemones
pokeApiServices.getPokemons = async () => {
    try {
        const resp = await fetch(url + '/pokemon')
        if (!resp.ok) throw new Error('error fetching pokemons')
        const data = await resp.json()
        return data        
    } catch (error) {
        console.log(error)
    }
}


pokeApiServices.getItems = async () => {
    try {
        const resp = await fetch(url + '/item')
        if (!resp.ok) throw new Error('error fetching items')
        const data = await resp.json()
        return data
    } catch (error) {
        console.log(error)
    }
}

pokeApiServices.obtenerSprites = async () => {
  try {

    const respuesta = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');
    const datos = await respuesta.json();

  
    const detalles = await Promise.all(
      datos.results.map(pokemon =>
        fetch(pokemon.url).then(res => res.json())
      )
    );

   
    const sprites = detalles.map(poke => ({
      nombre: poke.name,
      imagen: poke.sprites.front_default
    }));

   
    console.log(sprites);
  } catch (error) {
    console.error('Error al obtener los sprites:', error);
  }
}




export default pokeApiServices