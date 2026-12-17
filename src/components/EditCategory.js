import { useEffect, useEffectEvent, useState } from "react";
import {useParams, useNavigate, useLocation} from 'react-router-dom';
import { useSelector, useDispatch } from "react-redux";
import useCreateAndEdit from "../api/useCreateAndEdit";
import {useForm} from 'react-hook-form';
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import useFetchCollection from "../api/useFetchCollection";


const EditCategory = ({objectData, action}) => {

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
        navigate('/categories');
      }
    }

    const doSubmit = (lastFormData) => {
      console.log('before submitting formdata');
      console.dir(lastFormData);
      setFormData(lastFormData)
      setIsSubmitted(true);
    };

  return (
    <Box display="flex" >
      <br></br>
      {headerTitle(action)}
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
    </Box>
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
          <h6>..... Edit Category</h6>
        </>
    )}
    case 'delete':{
      return(
        <>
       <h6>..... Delete Category</h6>
        </>
    )}
    case 'add':{
      return(
        <>
        <h6>..... Add Category</h6>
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
        <Button type="reset" variant="outlined">Reset</Button>
        </>
    )}
    case 'delete':{
      return(
        <>
        <Button variant="contained" type="submit" >Delete</Button> 
        <Button type="reset" variant="outlined">Cancel</Button>
        </>
    )}
    case 'add':{
      return(
        <>
        <Button variant="contained" type="submit" >Add</Button> 
        <Button type="reset" variant="outlined">Cancel</Button>
        </>
    )}
  }
  }
 