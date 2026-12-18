
import * as actions from '../actions/categoryActions';

const initialState = {
    data: [],
    isLoading:false,
    error: null
};

const categoryReducer =  (state = initialState, action) => {
    switch (action.type) {
         case actions.GET_ALL_CATEGORIES_REQUEST: {  
                console.log('inside GET_ALL_CATEGORIES_REQUEST');
                console.dir();   
                return {...state, isLoading: true, error: null
                };
        }
         case actions.GET_ALL_CATEGORIES_SUCCESS: {  
                console.log('inside GET_ALL_CATEGORIES_SUCCESS');
                console.dir(action.payload);   
                return {...state, data: action.payload,  isLoading: false, error: null
                };
        }
        case actions.GET_ALL_CATEGORIES_FAILURE: {  
                console.log('inside GET_ALL_CATEGORIES_FAILURE');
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