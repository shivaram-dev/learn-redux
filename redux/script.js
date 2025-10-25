// 3 core principles of redux
// 1. single source of truth
// 2. state is read-only. The only way to change the state is by dispatching actions {type, payload}
// 3. changes are made with pure functions (reducers)

const redux = require('redux');

// const createStore = redux.createStore;

const ORDER_PIZZA = 'ORDER_PIZZA';
// Action
// const action = {
//     type: ORDER_PIZZA,
//     shop_name: "Pizza Shop"
// }

// Action creator = a function that returns action
function orderPizza() {
    return {
        type: ORDER_PIZZA,
        // payload: 90
    }
}

// Initial State
const initialState = {
    pizzaBase: 100,
    // toppings: ['cheese', 'capsicum']
}

// Reducer
const reducer = (state=initialState, action) => {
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


// STORE 
// 1. It is responsible for holding application state
// const store = createStore(reducer);
const store = redux.createStore(reducer);

// 2. It exposes a method called getState() which gives access to the current state in the store
// We can access state because we passed initialState as default value in reducer function parameter
console.log('Initial State', store.getState());

// 3. Register Listeners via subscribe(listener)
// The listener function in subscribe() runs when we update the state by dispatching an action
const unsubscribe = store.subscribe(() => {
    console.log('Updated State', store.getState());
})

// 4. It allows us to update the state via dispatch(action)
store.dispatch(orderPizza());
store.dispatch(orderPizza());
store.dispatch(orderPizza());
store.dispatch(orderPizza());
store.dispatch(orderPizza());

// 5. Handles unregistering of listeners via the function returned by subscribe(listener)
unsubscribe();
// The listener function in subscribe() will not run after unsubscribing
store.dispatch(orderPizza());
store.dispatch(orderPizza());