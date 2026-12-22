import { useEffect, useState } from "react";
import {useForm} from 'react-hook-form';
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import useCreateAndEditProduct from "../api/useCreateAndEditProduct";
import { styled } from '@mui/material/styles';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { grey } from "@mui/material/colors";

const EditProduct = ({selectedCategoryId, objectData, action, onCompletion}) => {

    const [formData, setFormData] = useState(null);
    const [isSubmitted, setIsSubmitted] = useState(false); 
  
    if(!objectData){
      objectData = {id:0,name:'',description:'',price:0, imageUrl:''};
    }
    console.log('edit prduct objectData.id =', objectData.id );
    const {
        register,
        handleSubmit,
        reset,
        formState: {errors}
    } = useForm();

    useEffect(() => {
      if(objectData.id === 0){
        return;
      }
      reset(objectData);
    }, [objectData]);

    const {data, isPending, error} = useCreateAndEditProduct(selectedCategoryId, "products", formData, isSubmitted, objectData.id, action);
  
    if(data) {
      if(isSubmitted) {
        setIsSubmitted(false);
        console.log('before onCompletion(action)', action );
        onCompletion(action);
      }
    }

    const doSubmit = (lastFormData) => {
      console.log('-----   before submitting formdata');
      console.dir(lastFormData);
      setFormData(lastFormData);
      setIsSubmitted(true);
    };

  return (
    //gridTemplateColumns: 'repeat(3, 1fr)'
    <Box sx={{ display: 'block', borderRadius:1 ,boxShadow: 2, border: 2, padding: 2 , margin:2, backgroundColor:"lightgrey"}}>
        <IconButton 
               onClick= { () => onCompletion(action)}>
        <CloseIcon></CloseIcon>
        </IconButton> 
          {headerTitle(action)}
      
    <form onSubmit={handleSubmit(doSubmit)} >
      <TextField
        name="name"
        id="name"
        {...register('name')}
        disabled={disabledField(action)}
        defaultValue={objectData?.name}
        label="Name"/>

       <TextField
        name="description"
        id="description"
         {...register('description')}
        disabled={disabledField(action)}
        defaultValue={objectData?.description}
        label="Description"/>
     
     <TextField
        name="price"
        id="price"
         {...register('price')}
        disabled={disabledField(action)}
        defaultValue={objectData?.price}
        label="Price"/>

    <Button sx={{margin:1, padding: 1}}
      component="label"
      role={undefined}
      variant="contained"
      color="info"
      tabIndex={-1}
      startIcon={<CloudUploadIcon />}>
      Upload file
      <VisuallyHiddenInput
        name="imageUrl"
        {...register('image')}
        type="file"
        onChange={(event) => console.log(event.target.files[0].name)}
      />
    </Button>

     {actionButtons(action)}
    </form>
    </Box>
  );
};

export default EditProduct;


const VisuallyHiddenInput = styled('input')({
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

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
          <h6>Edit Product</h6>
        </>
    )}
    case 'delete':{
      return(
        <>
       <h6>Delete Product</h6>
        </>
    )}
    case 'add':{
      return(
        <>
        <h6>Add Product</h6>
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
 