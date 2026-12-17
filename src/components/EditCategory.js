import { useEffect, useEffectEvent, useState } from "react";
import {useParams, useNavigate, useLocation} from 'react-router-dom';
import { useSelector, useDispatch } from "react-redux";
import useCreateAndEdit from "../api/useCreateAndEdit";
import {useForm} from 'react-hook-form';
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import useFetchCollection from "../api/useFetchCollection";


const EditCategory = () => {

    const [formData, setFormData] = useState(null);
    const [isSubmitted, setIsSubmitted] = useState(false); 
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        reset,
        formState: {errors}
    } = useForm();

    const {id} = useParams();
    const selectedCategory  =  useSelector( state => state.category.categories.filter( cat => (cat.id === id))[0]);
   
    useEffect(() => {
      reset(selectedCategory);
      
    }, [id]);

    const {data, isPending, error} = useCreateAndEdit("categories", formData, isSubmitted, id);
  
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
    <h6>  ..... Edit Category</h6>  
    
    <form onSubmit={handleSubmit(doSubmit)} >
      <Box style={{margin: 5, padding:5, display: "inline-flex"}}>
      <TextField
        name="name"
        id="name"
        {...register('name')}
        defaultValue={selectedCategory?.name}
        label="Category Name"
      />
       <TextField
        name="description"
        id="description"
         {...register('description')}
        defaultValue={selectedCategory?.description}
        label="Category description"
      />
     
      </Box>

      <Button variant="contained" type="submit" >Save</Button>
      <Button type="reset" variant="outlined">Reset</Button>
    </form>
    </Box>
  );
};

export default EditCategory;
