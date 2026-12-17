
const ADD_CATEGORY = 'ADD_CATEGORY';
const REMOVE_CATEGORY = 'REMOVE_CATEGORY';
const UPDATE_CATEGORY = 'UPDATE_CATEGORY';
const GET_ALL_CATEGORIES = 'GET_ALL_CATEGORIES';
const GET_CATEGORY = 'GET_CATEGORY';
const SET_SELECTED_CATEGORY = 'SET_SELECTED_CATEGORY';

export const addCategory = (data) => ({
    type: ADD_CATEGORY,
    payload:data
});

export const updateCategory = (data) => ({
    type: UPDATE_CATEGORY,
    payload:data
});

export const removeCategory = () => ({
    type: REMOVE_CATEGORY
});

export const getAllCategories = (data) => ({
    type: 'GET_ALL_CATEGORIES',
    payload: data
});


export const getCategory = (id) => ({
    type: GET_CATEGORY,
    payload: id
});

export const setSelectedCategory = (id) => ({
    type: SET_SELECTED_CATEGORY,
    payload: id
});


const initialState = {
    categories: [],
    selectedCategory:{}
};

const categoryReducer =  (state = initialState, action) => {

    switch (action.type) {
        case SET_SELECTED_CATEGORY: {
            console.log('setSelectedCategory: with id; ', action.payload);
            console.dir(state);
            return {...state,
                    selectedCategory: state.categories.filter( cat => cat.id === action.payload)[0]
            };
        }
         case GET_ALL_CATEGORIES: {  
                console.log('inside GET_ALL_CATEGORIES');
                console.dir(action.payload);   

                return {...state,
                    categories: action.payload
                };
        }
        case UPDATE_CATEGORY: {
            const catId = state.categories.findIndex(action.payload.id);
            const part1 = state.categories.slice(0,catId);
            const part2 = state.categories.slice(catId+1);
            const result = part1.concat(part2);
            console.log('UPDATE_CATEGORY');
            console.log('after state before fetching ... inside reducer');
            console.dir(result);
            return { ...state, categories: result };
        // case REMOVE_CATEGORY:
        // return { ...state, count: state.count - 1 };
        }
        case ADD_CATEGORY: {
            console.log('ADD_CATEGORY');
            return { ...state, categories: [...state.categories].push(action.payload)};
        }
        case GET_CATEGORY:
            return state ;    
        default:
            return state;
    }
};

export default categoryReducer;