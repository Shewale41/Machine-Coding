
import {useState} from 'react';


const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 60000 },
  { id: 2, name: "Phone", category: "Electronics", price: 25000 },
  { id: 3, name: "Shoes", category: "Fashion", price: 3000 },
  { id: 4, name: "T-Shirt", category: "Fashion", price: 1000 },
  { id: 5, name: "Keyboard", category: "Electronics", price: 2000 }
];

export function List() {

    const [product,setProduct] = useState(products);
    const [search,setSearch] = useState("");
    const [category,setCategory] = useState("All");

    function handleDelete(id) {
    setProduct((prevProducts) =>
      prevProducts.filter((product) => product.id !== id)
    );
  }

    const filteredProducts = product.filter((prod)=>{
        const searchTrim = search.toLowerCase().trim();
        const searchResult = prod.name.toLowerCase().includes(searchTrim);
        const categoryResult = category === "All" || prod.category === category;
        return categoryResult && searchResult;
    })


  return (
    <div>
        <div>
            <input placeholder='search by name' value={search} onChange={(e)=>setSearch(e.target.value)}/>
            <select placeholder='All' value={category} onChange={(e)=>setCategory(e.target.value)} >
                <option value="All">All</option>
                <option value="Electronics">Electronics</option>
                <option value="Fashion">Fashion</option>
            </select>
             {filteredProducts.length > 0 ? (
        filteredProducts.map((product) => (
          <div key={product.id}>
            <p>
              <strong>{product.name}</strong> — ₹{product.price}
            </p>
            <button type="button" onClick={() => handleDelete(product.id)}>
              Delete
            </button>
          </div>
        ))
      ) : (
        <p>No products found</p>
      )}
        </div>


    </div>
  )
}

export default List