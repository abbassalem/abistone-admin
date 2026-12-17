import { useEffect, useState } from "react";
import {useParams, useNavigate} from 'react-router-dom';
import { useSelector } from "react-redux";
import useCreateAndEdit from "../api/useCreateAndEdit";
import {useForm} from 'react-hook-form';
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

const CreateCategory = () => {
  
    const navigate = useNavigate();  

    const [submitted, setSubmitted] = useState(false);
    const [payload, setPayload] = useState(false);

    
    const {
      register,
      handleSubmit,
      formdata,
    } = useForm();
    
    const doSubmit = (data) => {
      console.log('before submitting formdata');
      console.dir(formdata);
      setPayload(data)
      setSubmitted(true);
    };
    
  const {data, isPending, error} = useCreateAndEdit("categories",payload , submitted, null);
  
  if(data) {
    navigate('/categories');
  }
  return (
    <Box display="flex">
      <br/>
    <h6>  ..... Add Category</h6>  
    <br/>

    <form onSubmit={handleSubmit(doSubmit)} >
      <Box style={{margin: 5, padding:5, display: "inline-flex"}}>
      <TextField
        name="name"
        id="name"
        {...register('name')}
        label="Category Name"
      />
       <TextField
        name="description"
        id="description"
         {...register('description')}
        label="Category description"
      />
     
      </Box>

      <Button variant="contained" type="submit" >Save</Button>
      <Button type="reset" variant="outlined">Reset</Button>
    </form>
    </Box>
  );
};

export default CreateCategory;
