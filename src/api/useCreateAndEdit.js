import { useState, useEffect } from "react";
import db from "../config/firebase";
import { addDoc, collection, deleteDoc, doc, getDoc, setDoc } from "firebase/firestore";
import { useDispatch } from "react-redux";
import useFetchCollection from "./useFetchCollection";
import getAllCategories from "../redux/thunks/getCategoryThunk";
import { useNavigate } from "react-router-dom";

const useCreateAndEdit = (collectionParam, docParam, isSubmitted, id, action) => {
    
  const [data, setData] = useState(null);
  const [isPending, setIsPending] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();


  console.log("passed id = ");
  console.dir(id);

  console.log("docParam = ");
  console.dir(docParam);

  useEffect(() => {
    console.log('line 1 docParam: ');
    console.dir(docParam);

    if (isSubmitted ) {
      const categoryCollection = collection(db, collectionParam);
      if(id) {
        console.log('catref.id = ' + id)
        const catRef = doc(categoryCollection, id);
        if(action === 'delete'){
            deleteDoc(catRef)
            .then(() => {
              setIsPending(false);
              setError(null);
              const newDoc = {id: catRef.id, docParam};
              setData(newDoc);
            })
            .catch((err) => {
              setIsPending(false);
              console.log("error deleting data: " + err.message);
              setError(err.message);
            })
        }else{
        setDoc(catRef, 
              docParam
            , { merge: true })
            .then(() => {
              setIsPending(false);
              setError(null);
              const newDoc = {id: catRef.id, docParam};
              setData(newDoc);
            })
            .catch((err) => {
              setIsPending(false);
              console.log("error fetching data: " + err.message);
              setError(err.message);
            })
          }
    } else {
        addDoc(categoryCollection, docParam )
            .then((ref) => {
              console.log("DocRef created with id: ", ref.id);
              setIsPending(false);
              setError(null);
              const newDoc = {id: ref.id, ...docParam};
              setData(newDoc);
             
            })
            .catch((err) => {
              setIsPending(false);
              console.log("error fetching data: " + err.message);
              setError(err.message);
            });
          }
    }
    dispatch(getAllCategories());
    // useNavigate('/categories');

  }, [isSubmitted]);

 
  return { data, isPending, error };
};

export default useCreateAndEdit;
