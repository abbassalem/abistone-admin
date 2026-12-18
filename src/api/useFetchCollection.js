import { useEffect, useState } from "react";
import db from "../config/firebase";
import { collection, getDocs} from 'firebase/firestore';


const useFetchCollection = (collectionParam) => {

  const [data, setData] = useState(null);
  const [isPending, setIsPending] = useState(true);
  const [error, setError] = useState(null);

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
      })
      .catch((err) => {
          setIsPending(false);
          console.log("error fetching data: " + err.message);
          setError(err.message);
        });
  }, [collectionParam]);

   
  return { data, isPending, error };
};

export default useFetchCollection;
