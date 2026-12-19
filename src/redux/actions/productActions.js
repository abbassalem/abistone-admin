
export const ADD_PRODUCT = 'ADD_PRODUCT';
export const REMOVE_PRODUCT = 'REMOVE_PRODUCT';
export const UPDATE_PRODUCT = 'UPDATE_PRODUCT';


// get products
export const GET_ALL_PRODUCTS_REQUEST = 'GET_ALL_PRODUCTS_REQUEST';
export const GET_ALL_PRODUCTS_SUCCESS = 'GET_ALL_PRODUCTS_SUCCESS';
export const GET_ALL_PRODUCTS_FAILURE = 'GET_ALL_PRODUCTS_ERROR';

// export const GET_PRODUCT = 'GET_PRODUCT';
// export const SET_SELECTED_PRODUCT = 'SET_SELECTED_PRODUCT';

// export const addCategory = (data) => ({
//     type: ADD_PRODUCT,
//     payload:data
// });

// export const updateCategory = (data) => ({
//     type: UPDATE_PRODUCT,
//     payload:data
// });

// export const removeCategory = () => ({
//     type: REMOVE_PRODUCT
// });

export const getAllProductsRequest = (categoryId) => ({
    type: 'GET_ALL_PRODUCTS_REQUEST',
    payload: categoryId
});

export const getAllProductsSuccess = (data) => ({
    type: 'GET_ALL_PRODUCTS_SUCCESS',
    payload: data
});

export const getAllProductsFailure = (error) => ({
    type: 'GET_ALL_PRODUCTS_FAILURE',
    payload: error
});

// export const getCategory = (id) => ({
//     type: GET_PRODUCT,
//     payload: id
// });

// export const setSelectedCategory = (id) => ({
//     type: SET_SELECTED_PRODUCT,
//     payload: id
// });

