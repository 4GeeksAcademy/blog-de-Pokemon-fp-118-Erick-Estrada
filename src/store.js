export const initialStore = () => {
  return {
    favorite: [], 
    likes : 0,
    message: null,
    todos: [
      {
        id: 1,
        title: "Make the bed",
        background: null,
      },


      {
        id: 2,
        title: "Do my homework",
        background: null,
      }
    ]
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {

    case 'getPokemons':
      return {
        ...store,
        pokemons: action.payload.data
      }

    case 'getItems':
      return {
        ...store,
        items: action.payload.data
      }

    case 'favorite':
      return {
        ...store,
        favorite: [...store.favorite, action.payload],
        likes: store.likes + 1
      }

    case 'unfav':
      return {
        ...store,
        favorite: store.favorite.filter(name => name !== action.payload),
        likes: store.likes - 1
      }

    case 'add_task':

      const { id, color } = action.payload

      return {
        ...store,
        todos: store.todos.map((todo) => (todo.id === id ? { ...todo, background: color } : todo))
      };
    default:
      throw Error('Unknown action.');
  }
}
