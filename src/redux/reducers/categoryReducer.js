
import * as productActions from '../actions/productActions';
import * as categoryActions from '../actions/categoryActions';

const initialState = {
    data: [],
    currentCategoryId:0,
    isLoading:false,
    error: null
};

const categoryReducer =  (state = initialState, action) => {
    switch (action.type) {
         case categoryActions.GET_ALL_CATEGORIES_REQUEST: {  
                return {...state,isLoading: true, error: null
                };
        }
         case categoryActions.GET_ALL_CATEGORIES_SUCCESS: {  
                return {...state, data: action.payload, isLoading: false, error: null
                };
        }
        case categoryActions.GET_ALL_CATEGORIES_FAILURE: {  
                return {...state, isLoading: false, error: action.payload
                };
        }

        case productActions.GET_ALL_PRODUCTS_REQUEST: {  
                return {...state,  currentCategoryId: action.payload, isLoading: true, error: null
                };
        }
         case productActions.GET_ALL_PRODUCTS_SUCCESS: {  
                const selectedCategory = state.data.filter(cat => cat.id === state.currentCategoryId)[0]; 
                const newcat = {...selectedCategory, products: action.payload};
                const selectedCategoryIndex = state.data.findIndex( cat => cat.id === state.currentCategoryId);
                let par1 = state.data.slice(0,selectedCategoryIndex);
                par1.push(newcat); 
                let par2 = state.data.slice(selectedCategoryIndex+1); 
                return {...state,  data: par1.concat(par2) , isLoading: false, error: null
                };
        }
        case productActions.GET_ALL_PRODUCTS_FAILURE: {  
                console.log('inside GET_ALL_PRODUCTS_FAILURE');
                console.dir(action.payload);   
                return {...state, isLoading: false, error: action.payload
                };
        }
        default:
            return state;
    }
};

export default categoryReducer;