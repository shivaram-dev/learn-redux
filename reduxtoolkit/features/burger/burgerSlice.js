const { pizzaActions } = require('../pizza/pizzaSlice');

const createSlice = require('@reduxjs/toolkit').createSlice;

const initialState = {
    burgerBuns: 200
}

const burgerSlice = createSlice({
    name: 'burger',
    initialState,
    // similar to switch-case in reducer
    reducers: {
        burger_order: (state) => {
            state.burgerBuns--;
        }
    },
    extraReducers: (builder) => {
        // builder.addCase(action_creator_function, reducer_function)
        builder.addCase(pizzaActions.pizza_order, (state) => {
            state.burgerBuns--;
        })
    }
})

// console.log(burgerSlice);

module.exports = burgerSlice.reducer;   // Default export
module.exports.burgerActions = burgerSlice.actions;  // Named export of action creators