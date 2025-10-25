const configureStore = require('@reduxjs/toolkit').configureStore;
const pizzaReducer = require('../features/pizza/pizzaSlice');
const burgerReducer = require('../features/burger/burgerSlice');
const productReducer = require('../features/products/productSlice')
// const reduxLogger = require('redux-logger');


// const logger = reduxLogger.createLogger();
// Automatically Combining Multiple Reducers
// Automatically Add Thunk Middleware
// Automatically Setup Redux Developer Tool

const store = configureStore({
    // no need to use combineReducers 
    reducer: {
        pizza: pizzaReducer,
        burger: burgerReducer,
        products: productReducer
    },
    // commented middleware because using this configureStore, we automatically get thunk middleware
    // middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger)
})

module.exports = store;

