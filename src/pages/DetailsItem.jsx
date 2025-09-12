import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const DetailsItem = () => {
  const { itemId } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/item/${itemId}`)
      .then(res => res.json())
      .then(data => setItem(data));
  }, [itemId]);

  if (!item) return <p>Loading item...</p>;

  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-md-6">
          <h2 className="text-capitalize">{item.name}</h2>
          <img src={item.sprites.default} alt={item.name} className="img-fluid w-25" />
          <p><strong>Category:</strong> {item.category.name}</p>
          <p><strong>Effect:</strong> {item.effect_entries[0]?.effect}</p>
        </div>
        <div className="col-md-6">
          <h4>Additional details</h4>
          <p><strong>Cost:</strong> {item.cost}</p>
          <p><strong>Attributes:</strong> {item.attributes.map(attr => attr.name).join(", ")}</p>
        </div>
      </div>
    </div>
  );
};

export default DetailsItem;
