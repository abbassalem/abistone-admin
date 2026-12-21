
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
                return {...state,  currentCategoryId: action.payload, isLoading: true, error: null
                };
        }
         case productActions.GET_ALL_PRODUCTS_SUCCESS: {  
                console.log('inside GET_ALL_PRODUCTS_SUCCESS');
                console.dir(action.payload);  
                const selectedCategory = state.data.filter(cat => cat.id === state.currentCategoryId)[0]; 
                console.log('selectedCategory reducer');
                console.dir(selectedCategory);
                const newcat = {...selectedCategory, products: action.payload};
                console.log('newcat reducer');
                console.dir(newcat);
                const selectedCategoryIndex = state.data.findIndex( cat => cat.id === state.currentCategoryId);
                console.log('selectedcategoryindex: '+ selectedCategoryIndex);

                // console.dir(state);
                let par1 = state.data.slice(0,selectedCategoryIndex);
                par1.push(newcat); 
                let par2 = state.data.slice(selectedCategoryIndex+1); 
                console.log('par1');
                console.dir(par1);
                console.log('par2');
                console.dir(par2);
                return {...state,  data: par1.concat(par2) , isLoading: false, error: null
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