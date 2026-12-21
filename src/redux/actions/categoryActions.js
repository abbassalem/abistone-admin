
export const ADD_CATEGORY = 'ADD_CATEGORY';
export const REMOVE_CATEGORY = 'REMOVE_CATEGORY';
export const UPDATE_CATEGORY = 'UPDATE_CATEGORY';
// export const GET_CURRENT_CATEGORY = 'GET_CURRENT_CATEGORY';



// get gaterories
export const GET_ALL_CATEGORIES_REQUEST = 'GET_ALL_CATEGORIES_REQUEST';
export const GET_ALL_CATEGORIES_SUCCESS = 'GET_ALL_CATEGORIES_SUCCESS';
export const GET_ALL_CATEGORIES_FAILURE = 'GET_ALL_CATEGORIES_ERROR';

// export const GET_CATEGORY = 'GET_CATEGORY';
// export const SET_SELECTED_CATEGORY = 'SET_SELECTED_CATEGORY';

// export const addCategory = (data) => ({
//     type: ADD_CATEGORY,
//     payload:data
// });

// export const updateCategory = (data) => ({
//     type: UPDATE_CATEGORY,
//     payload:data
// });

// export const removeCategory = () => ({
//     type: REMOVE_CATEGORY
// });

export const getAllCategoriesRequest = () => ({
    type: 'GET_ALL_CATEGORIES_REQUEST'
});

export const getAllCategoriesSuccess = (data) => ({
    type: 'GET_ALL_CATEGORIES_SUCCESS',
    payload: data
});

export const getAllCategoriesFailure = (error) => ({
    type: 'GET_ALL_CATEGORIES_FAILURE',
    payload: error
});

// export const getCurrentCategory = (id) => ({
//     type: GET_CURRENT_CATEGORY,
//     payload: id
// });

// export const setSelectedCategory = (id) => ({
//     type: SET_SELECTED_CATEGORY,
//     payload: id
// });

