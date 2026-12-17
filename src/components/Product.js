import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import {db} from './../config/firebase';
import {addDoc, collection} from 'firebase/firestore';

// const Product = () =>  {
    
//     let product = {
//         id: "1",
//         name:"Margharita",
//         description: "Margharita description",
//         category:"Pizza"
//     }

const createProduct = async () => {
    try{
        const docRef = await addDoc(collection(db, "products"), { product});
        console.log(docRef);
        console.info(docRef.data);
    }catch(er){
        console.error(er)
    }
    
    return(
        <>
            <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" />
                <Card.Body>
                    <Card.Title>{product.name}</Card.Title>
                    <Card.Text>
                        {product.description}
                    </Card.Text>
                    <Button variant="primary">Add</Button>
                </Card.Body>
            </Card>
            <button onClick={createUser()}></button>
            <input type="text" value={product.name}></input>
        </>
        )  
}

export default Product;