import { useEffect, useState } from "react";
import db from "../config/firebase";
import { collection, getDocs} from 'firebase/firestore';
import { useDispatch, useSelector } from "react-redux";
import { getAllCategories, setSelectedCategory } from "../redux/reducers/categoryReducer";


const useFetchCollection = (collectionParam) => {

  const dispatch = useDispatch();
  const [data, setData] = useState(null);
  const [isPending, setIsPending] = useState(true);
  const [error, setError] = useState(null);

  // const categoryData  =  useSelector( state => state.category.categories);

  useEffect(() => {

    getDocs(collection(db, collectionParam))
      .then((querySnapshot) => {
        const tempDoc = []
        querySnapshot.forEach((doc) => {
          tempDoc.push({ id: doc.id, ...doc.data() })
        });
          setIsPending(false);
          setError(null);
          setData(tempDoc);
          console.log('success in fetching collection');
          console.log(tempDoc);
          dispatch(getAllCategories(tempDoc));
           //TODO: look it up
          // if(id){
          // dispatch(setSelectedCategory(id));
          // }
      })
      .catch((err) => {
          setIsPending(false);
          console.log("error fetching data: " + err.message);
          setError(err.message);
        });
  }, []);

  return { data, isPending, error };
};

export default useFetchCollection;
