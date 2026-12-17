
export const LOGIN = 'LOGIN';
export const GET_CURRENT_USER = 'REMOVE_CATEGORY';
export const LOGOUT = 'LOGOUT';

export const login = () => ({
    type: LOGIN
});

export const logout = () => ({
    type: LOGOUT
});

export const getCurrentUser = () => ({
    type: GET_CURRENT_USER
});

const initialState = {
    loggedIn: false,
    currentUser: null
};

export const authReducer = (state = initialState, action) => {
    switch (action.type) {
        case LOGIN:
            return { ...state, loggedIn: true };
        case LOGOUT:
            return { ...state, loggedIn:false };
        case GET_CURRENT_USER:
            return { ...state, currentUser: null }; 
          
        default:
            return state;
    }
};

export default authReducer;