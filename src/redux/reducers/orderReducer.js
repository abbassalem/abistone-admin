export const ADD_ORDER = 'ADD_ORDER';
export const REMOVE_ORDER = 'REMOVE_ORDER';
export const GET_ALL_ORDERS = 'GET_ALL_CATEGORIES';
export const GET_ORDER = 'GET_CATEGORY';

const initialState = {
    orders:[]
};

const orderReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_ORDER:
            return { ...state };
        case REMOVE_ORDER:
            return { ...state};
        default:
            return state;
    }
};

export default orderReducer;
