const redux = require('redux');

const ORDER_PIZZA = 'ORDER_PIZZA';
const ORDER_BURGER = 'ORDER_BURGER';

function orderPizza() {
    return {
        type: ORDER_PIZZA,
    }
}

function orderBurger() {
    return {
        type: ORDER_BURGER,
    }
}


// const initialState = {
//     pizzaBase: 100,
//     burgerBuns: 200
// }

const initialStateForPizza = {
    pizzaBase: 100
}
const initialStateForBurger = {
    burgerBuns: 200
}

// Instead of handling pizza and burger in a single reducer, we will create multiple reducers
// const reducer = (state=initialState, action) => {
//     switch(action.type) {
//         case ORDER_PIZZA:
//             return {
//                 ...state,
//                 pizzaBase: state.pizzaBase - 1
//             }
//         case ORDER_BURGER:
//             return {
//                 ...state,
//                 burgerBuns: state.burgerBuns - 1
//             }
//         default:
//             return state;
//     }
// }

const reducerPizza = (state=initialStateForPizza, action) => {
    switch(action.type) {
        case ORDER_PIZZA:
            return {
                ...state,
                pizzaBase: state.pizzaBase - 1
            }
        default:
            return state;
    }
}


const reducerBurger = (state=initialStateForBurger, action) => {
    switch(action.type) {
        case ORDER_BURGER:
            return {
                ...state,
                burgerBuns: state.burgerBuns - 1
            }
        // Whenever we dispatch an action both reducers will receive that action, but one of them will act on that action while the other reducer ignores it.
        // We need extraReducers in redux toolkit to implement this
        // special case of buy one pizza and get one burger for free
        case ORDER_PIZZA:
            return {
                ...state,
                burgerBuns: state.burgerBuns - 1
            }
        default:
            return state;
    }
}

const rootReducer = redux.combineReducers({
    pizza: reducerPizza,
    burger: reducerBurger
})

// const store = redux.createStore(reducer);

const store = redux.createStore(rootReducer);

console.log('Initial State', store.getState());

const unsubscribe = store.subscribe(() => {
    console.log('Updated State', store.getState());
})

store.dispatch(orderPizza());
store.dispatch(orderPizza());
store.dispatch(orderBurger());
store.dispatch(orderBurger());

unsubscribe();
store.dispatch(orderPizza());
store.dispatch(orderPizza());