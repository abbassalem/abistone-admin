import { useEffect, useState } from "react";
import {useNavigate} from 'react-router-dom';
import useCreateAndEdit from "../api/useCreateAndEdit";
import {useForm} from 'react-hook-form';
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

const EditCategory = ({objectData, action, onCompletion}) => {

    const [formData, setFormData] = useState(null);
    const [isSubmitted, setIsSubmitted] = useState(false); 
    const navigate = useNavigate();

    if(!objectData){
      objectData = {id:0,name:'',description:''};
    }
    console.log('edit category objectData.id =', objectData.id);
    const {
        register,
        handleSubmit,
        reset,
        formState: {errors}
    } = useForm();

    // const {id} = useParams();
    // const selectedCategory  =  useSelector( state => state.category.categories.filter( cat => (cat.id === id))[0]);
   
    useEffect(() => {
      if(objectData.id === 0){
        return;
      }
      reset(objectData);
    }, [objectData]);

    const {data, isPending, error} = useCreateAndEdit("categories", formData, isSubmitted, objectData.id, action);
  
    if(data) {
      if(isSubmitted) {
        setIsSubmitted(false);
        console.log('before onCompletion(action)', action );
        onCompletion(action);
        // navigate('/categories');
      }
    }


    const doSubmit = (lastFormData) => {
      console.log('before submitting formdata');
      console.dir(lastFormData);
      setFormData(lastFormData);
      setIsSubmitted(true);
    };

  return (
    <fieldset style={{ align: 'center',width: "50%", border: "5  solid #0011" }} >
      <legend>  
        {headerTitle(action)}
        <IconButton style={{display:'list-item'}} 
               onClick= { () => onCompletion(action)}>
        <CloseIcon></CloseIcon>
        </IconButton> 
         
        </legend>  
      
    <form onSubmit={handleSubmit(doSubmit)} >
      <Box style={{margin: 5, padding:5, display: "inline-flex"}}>
      <TextField
        name="name"
        id="name"
        {...register('name')}
        disabled={disabledField(action)}
        defaultValue={objectData?.name}
        label="Category Name"/>
       <TextField
        name="description"
        id="description"
         {...register('description')}
        disabled={disabledField(action)}
        defaultValue={objectData?.description}
        label="Category description"
      />
     
      </Box>

     {actionButtons(action)}
    </form>
    </fieldset>
  );
};

export default EditCategory;

const disabledField = (action) => {
      switch(action) {
        case 'edit':{
          return false;
        }
        case 'delete':{
          return true;
        }
        case 'add':{
          return false;
        }
  }
}

const headerTitle = (action) => {
  switch(action) {
    case 'edit':{
      return(
        <>
          <h6>   Edit Category</h6>
        </>
    )}
    case 'delete':{
      return(
        <>
       <h6>   Delete Category</h6>
        </>
    )}
    case 'add':{
      return(
        <>
        <h6>   Add Category</h6>
        </>
    )}
  }
  }

  const actionButtons = (action) => {
  switch(action) {
    case 'edit':{
      return(
        <>
        <Button variant="contained" type="submit" >Update</Button> 
        {/* <Button  variant="text" onClick={ ()=> onCompletion(action)}>Cancel</Button> */}
        </>
    )}
    case 'delete':{
      return(
        <>
        <Button variant="contained" type="submit" >Delete</Button> 
        {/* <Button  variant="text" onClick={ ()=> onCompletion(action)}>Cancel</Button> */}
        </>
    )}
    case 'add':{
      return(
        <>
        <Button variant="contained" type="submit" >Add</Button> 
        {/* <Button  variant="text" onClick={ ()=> onCompletion(action)}>Cancel</Button> */}
        </>
    )}
  }
  }
 