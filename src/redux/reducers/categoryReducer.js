
import * as productActions from '../actions/productActions';
import * as categoryActions from '../actions/categoryActions';

const initialState = {
    data: [],
    selectedCategoryId:0,
    isLoading:false,
    error: null
};

const categoryReducer =  (state = initialState, action) => {
    switch (action.type) {
         case categoryActions.GET_ALL_CATEGORIES_REQUEST: {  
                console.log('inside GET_ALL_CATEGORIES_REQUEST');
                console.dir();   
                return {...state,isLoading: true, error: null
                };
        }
         case categoryActions.GET_ALL_CATEGORIES_SUCCESS: {  
                console.log('inside GET_ALL_CATEGORIES_SUCCESS');
                console.dir(action.payload);
                return {...state, data: action.payload, isLoading: false, error: null
                };
        }
        case categoryActions.GET_ALL_CATEGORIES_FAILURE: {  
                console.log('inside GET_ALL_CATEGORIES_FAILURE');
                console.dir(action.payload);   
                return {...state, isLoading: false, error: action.payload
                };
        }

        case productActions.GET_ALL_PRODUCTS_REQUEST: {  
                console.log('inside GET_ALL_PRODUCTS_REQUEST');
                console.dir();   
                return {...state,  selectedCategoryId: action.payload, isLoading: true, error: null
                };
        }
         case productActions.GET_ALL_PRODUCTS_SUCCESS: {  
                console.log('inside GET_ALL_PRODUCTS_SUCCESS');
                console.dir(action.payload);  
                const selectedCategory = state.data.filter(cat => cat.id === state.selectedCategoryId)[0]; 
                Object.assign(selectedCategory, {products: action.payload});
                console.log('assigned new object');
                console.dir(selectedCategory);
                console.log('new state');
                console.dir(state); 
                return {...state,  isLoading: false, error: null
                };
        }
        case productActions.GET_ALL_PRODUCTS_FAILURE: {  
                console.log('inside GET_ALL_PRODUCTS_FAILURE');
                console.dir(action.payload);   
                return {...state, isLoading: false, error: action.payload
                };
        }
        // case actions.UPDATE_CATEGORY: {
        //     const catId = state.categories.findIndex(action.payload.id);
        //     const part1 = state.categories.slice(0,catId);
        //     const part2 = state.categories.slice(catId+1);
        //     const result = part1.concat(part2);
        //     console.log('UPDATE_CATEGORY');
        //     console.log('after state before fetching ... inside reducer');
        //     console.dir(result);
        //     return { ...state, categories: result };
        // }
        default:
            return state;
    }
};

export default categoryReducer;