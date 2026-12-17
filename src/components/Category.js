import {Badge, ButtonGroup, Button} from 'react-bootstrap'
import {increment,decrement} from './../redux/actions';
import { useDispatch, useSelector } from 'react-redux';


const Category = () => {
    const dispatch = useDispatch();
    const counter = useSelector((state)=> state.count);
    return(
        <>
        <br></br>
          <Badge>{counter}</Badge>
         <br></br>
          <ButtonGroup aria-label="Basic example">
                <Button variant='secondary' onClick={()=> dispatch(increment())} name='Increment'>Increment Button</Button>
                <Button variant='primary' onClick={()=> dispatch(decrement())} name='Decrement'>Decrement Button</Button>
          </ButtonGroup>
        </>
    ) 
}


export default Category;