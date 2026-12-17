import  categoryReducer from './categoryReducer';
import  orderReducer from './orderReducer';
import authReducer  from './authReducer';
import {configureStore, combineReducers} from '@reduxjs/toolkit';

const rootReducer = combineReducers({
    auth: authReducer,
    category: categoryReducer,
    order: orderReducer
})

const store = configureStore({ reducer: rootReducer })
export default store;

