import { collection, doc, getDocs } from "firebase/firestore";
import { getAllProductsFailure, getAllProductsRequest, getAllProductsSuccess } from "../actions/productActions";
import db from "../../config/firebase";

export const getAllProducts = (categoryId) => {
  console.log('inside product thunk with catId');
  console.dir(categoryId);

  return async (dispatch) => {
    dispatch(getAllProductsRequest(categoryId));
    try {
        const productColRef = collection(db, "categories", categoryId, "products"); 
      // const categoryRef = await collection(db, "categories",categoryId);
        // const productCollectionRef = collection(categoryRef, "products");
        const docs = await getDocs(productColRef);
        console.log('docs ... thunk product')
        console.dir(docs);
        const tempDoc = [];
        docs.forEach((doc) => {
            tempDoc.push({id: doc.id, ...doc.data()});
        })
        console.log('before fetching getAllProductSuccess')
        console.dir(tempDoc);
        dispatch(getAllProductsSuccess(tempDoc));
    } catch (error) {
          console.log("error fetching data: " + error.message);
      dispatch(getAllProductsFailure(error.message));
    }
  };
};

export default getAllProducts;