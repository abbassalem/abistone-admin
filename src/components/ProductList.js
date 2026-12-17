
import Button from "react-bootstrap/Button";
import { useState } from "react";
import ListGroup  from "react-bootstrap/ListGroup"; 
import Badge from "react-bootstrap/Badge"; 
import {Outlet, useNavigate} from 'react-router-dom';


const ProductList = () => {

   const data = null;
   const  isPending = true;
   const error  =  'no'; 
// useFetchCollection("products");
   const [selectedItemId, setSelectedItemId] = useState("");

    const navigate = useNavigate();

    const handleSelectCategory = (id) => {
        console.log('clicked ');
        console.dir(id);
        setSelectedItemId(id);
    }

return(
    <section>
        <br></br>
        <h5>Product List</h5>       
                {isPending && <p>Loading products ...</p>}
                {error && <p>{error}</p>}
    {data && data.map( 
        (singleProduct) => 
    (
        <ListGroup  as="ul" style={{padding:3}} className="d-flex justify-content-start">
            <ListGroup.Item key={singleProduct.id} variant="secondary" as="li"
                onClick={(e) => handleSelectCategory(singleProduct.id)}  
                active={singleProduct.id === selectedItemId}
                className="d-flex justify-content-between align-items-middle">
                    <div className="fw-bold ms-2 align-start me-auto">{singleProduct.name}  
                        
                    </div>
                    <div className=" me-auto align-start ms-6">{singleProduct.description} </div>
        
                  <Badge className="ms-1" bg="secondary" pill>14</Badge>
                  <Button variant="light" className="ms-1" onClick={ ()=> navigate('create')}>Edit</Button>
                  <Button variant="light" className="ms-1" onClick={ ()=> navigate('products')}>Show Products</Button>
            </ListGroup.Item>
        </ListGroup>
    ))}
    <br/>
    <hr/>
    <Outlet />

    </section>

    
    
    )
}

export default ProductList;