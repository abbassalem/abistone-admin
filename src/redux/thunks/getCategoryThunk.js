import { collection, getDocs } from "firebase/firestore";
import { getAllCategoriesFailure, getAllCategoriesRequest, getAllCategoriesSuccess } from "../actions/categoryActions";
import db from "../../config/firebase";

export const getAllCategories = () => {
    
  return async (dispatch) => {
    dispatch(getAllCategoriesRequest());
    try {
        const docs = await getDocs(collection(db, "categories"));
        const tempDoc = [];
        docs.forEach((doc) => {
            tempDoc.push({id: doc.id, ...doc.data()});
        })
        dispatch(getAllCategoriesSuccess(tempDoc));
    } catch (error) {
          console.log("error fetching data: " + error.message);
      dispatch(getAllCategoriesFailure(error.message));
    }
  };
};

export default getAllCategories;