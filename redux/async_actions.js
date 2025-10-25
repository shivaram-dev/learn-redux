const redux = require("redux");
const thunk = require("redux-thunk").thunk;
// we have to use .thunk (or) .default when importing redux-thunk
const axios = require("axios");

// Action types
const FETCH_REQUEST = "FETCH_REQUEST";
const FETCH_SUCCESS = "FETCH_SUCCESS";
const FETCH_ERROR = "FETCH_ERROR";

// State
const initialState = {
    loading: false,
    products: [],
    error: false,
};

// Action creators will return actions
function fetchRequest() {
    return {
        type: FETCH_REQUEST,
    };
}
function fetchSuccess(products) {
    return {
        type: FETCH_SUCCESS,
        payload: products,
    };
}
function fetchError() {
    return {
        type: FETCH_ERROR,
    };
}

// Reducers
const reducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_REQUEST:
            return {
                ...state,
                loading: true,
            };
        case FETCH_SUCCESS:
            return {
                ...state,
                loading: false,
                products: action.payload,
                // error: false
            };
        case FETCH_ERROR:
            return {
                ...state,
                loading: false,
                error: true,
            };
        default:
            return state;
    }
};

// Action creator will return function
// Thunk Action creator
const fetchProducts = () => {

    // this returned function doesn't have to be pure
    // Allowed to perform side effects such as asynchronous API call
    // Also we can dispatch actions from this function
    // return function (dispatch, getState) {
    return function (dispatch) {
        dispatch(fetchRequest());
        axios
            .get("https://fakestoreapi.com/products")
            .then((response) => {
                const products = response.data.map((product) => product.title);
                dispatch(fetchSuccess(products));
            })
            .catch((err) => {
                dispatch(fetchError());
            });
    };
};


// Store
const store = redux.createStore(reducer, redux.applyMiddleware(thunk));

store.subscribe(() => {
    console.log(store.getState());
});

store.dispatch(fetchProducts());

