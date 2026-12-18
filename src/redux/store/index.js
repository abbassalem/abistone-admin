import {applyMiddleware} from 'redux';
import {thunk} from 'redux-thunk';
import {configureStore, combineReducers} from '@reduxjs/toolkit';

import  categoryReducer from '../reducers/categoryReducer';
import  orderReducer from '../reducers/orderReducer';
import authReducer  from '../reducers/authReducer';

const rootReducer = combineReducers({
    authReducer: authReducer,
    categoryReducer: categoryReducer,
    orderReducer: orderReducer
})

const store = configureStore({ reducer: rootReducer }, applyMiddleware(thunk));
export default store;

