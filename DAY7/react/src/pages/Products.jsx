import { Link } from "react-router";

const products = [
    {id: 1, name:'pen', price:10},
    {id: 2, name:'notebook', price:50},
    {id: 3, name:'bag', price:100},
]


function Products() {
    return(
        <section>
            <h1 className="mb-4 text-2xl font-bold">Products</h1>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {products.map((p) => (
                    <li key={p.id}>
                        <Link to={`/products/${p.id}`} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md;">{p.name}</Link> - Rs. {p.price}
                    </li>
                ))}
            </div>

        </section>
    )
}


export { products };
export default Products;