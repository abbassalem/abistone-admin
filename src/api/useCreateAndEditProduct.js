import { useState, useEffect } from "react";
import db from "../config/firebase";
import { addDoc, collection, deleteDoc, doc, getDoc, setDoc } from "firebase/firestore";
import { useDispatch } from "react-redux";
import getAllProducts from "../redux/thunks/getProductThunk"; 
import { useNavigate } from "react-router-dom";

const useCreateAndEditProduct = (categoryId,collectionParam, docParam, isSubmitted, id, action) => {
    
  const [data, setData] = useState(null);
  const [isPending, setIsPending] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  console.log("passed category id = ");
  console.dir(categoryId);

  console.log("docParam = ");
  console.dir(docParam);


  useEffect( () => {

    if (isSubmitted ) {
      //1
      // const catRef = doc(db, "categories", categoryId); 
      // 2
      // const productColRef = collection(catRef, "products"); 
      // 3
      const productColRef = collection(db, "categories", categoryId, "products"); 

      if(id) {
        const productRef = doc(productColRef, id);
        if(action === 'delete'){
            deleteDoc(productRef)
            .then(() => {
              setIsPending(false);
              setError(null);
              const newDoc = {id: productRef.id, docParam};
              setData(newDoc);
            })
            .catch((err) => {
              setIsPending(false);
              console.log("error deleting data: " + err.message);
              setError(err.message);
            })
        }else{
          setDoc(productRef, 
              docParam
            , { merge: true })
            .then(() => {
              setIsPending(false);
              setError(null);
              const newDoc = {id: productRef.id, docParam};
              setData(newDoc);
            })
            .catch((err) => {
              setIsPending(false);
              console.log("error fetching data: " + err.message);
              setError(err.message);
            })
          }
    } else {
        addDoc(productColRef, docParam )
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
    // dispatch(getAllProducts());

  }, [isSubmitted]);

 
  return { data, isPending, error };
};

export default useCreateAndEditProduct;
