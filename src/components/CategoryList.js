
import { useState } from "react";
import ListGroup  from "react-bootstrap/ListGroup"; 
import useFetchCollection from "../api/useFetchCollection";
import {Outlet, useNavigate} from 'react-router-dom';
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import EditDocument from   "@mui/icons-material/EditDocument";

const CategoryList = () => {

    const [selectedCategoryId, setSelectedCategoryId] = useState("");
    const { data, isPending, error } = useFetchCollection("categories");
    const navigate = useNavigate();

    const handleSelectCategory = (id) => {
        setSelectedCategoryId(id);
    }

    const handleCreateCategory = () => {         
        console.log('Create category clicked ');
        navigate('create');
    }

    const handleEditCategory = (id) => {    
        console.log('Edit clicked ', id);
        setSelectedCategoryId(id); 
        navigate(`edit/${id}`);
    }

return(
    <section>
        <br></br>
        <h5>Category List</h5>       
                {isPending && <p>Loading user details...</p>}
                {error && <p>{error}</p>}
    {data && data.map( 
        (singleCategory) => 
    (
        <ListGroup as="ul" style={{padding:3}} className="d-flex justify-content-start">
            <ListGroup.Item key={singleCategory.id} variant="secondary" as="li"
                // onClick={(e) => handleSelectCategory(singleCategory.id)}  
                active={singleCategory.id === selectedCategoryId}
                className="d-flex justify-content-between align-items-middle">
                    
                    <div className="fw-bold ms-2 align-start me-auto">{singleCategory.name}  </div>
                    <div className=" me-auto align-start ms-6">{singleCategory.description} </div>
        
                    <IconButton>
                        <Badge
                            badgeContent={12}
                            color="success">
                           <EditDocument color="action" />
                        </Badge>
                    </IconButton>
                  <Button color="blue"  variant="outlined"  onClick={() => handleEditCategory(singleCategory.id)} >
                            Edit
                    </Button>
            </ListGroup.Item>
        </ListGroup>
    ))}

    <Button variant="contained" onClick={() => handleCreateCategory()} >
                            New Category
                    </Button>
    <br/>
    <Outlet />
    </section>
    )
}

export default CategoryList;