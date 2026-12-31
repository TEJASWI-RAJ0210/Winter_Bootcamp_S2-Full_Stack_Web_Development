import { products } from "./Products";
import { useParams, Link } from "react-router";

function ProductDetail(){
    const {id} = useParams();

    const product = products.find((p) => p.id === Number(id));

    if (!product ){
        return <p>product not found</p>
    }

    return (
        <section>
            <Link to='/products'>Back to products</Link>
            <h1>{product.name} </h1>
            <p>price: Rs. {product.price}</p>
        </section>
    )

}

export default ProductDetail;