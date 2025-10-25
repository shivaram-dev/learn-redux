const redux = require('redux');
const produce = require('immer').produce;


const FILL_UPDATE = 'FILL_UPDATE';

const initialState = {
    type: "Veggie",
    ingredients: {
        bread: "Whole Grain",
        filling: "Lettuce and Tomato",
        sauce: "Mustard"
    }
}

const updateFill = (filling) => {
    return {
        type: FILL_UPDATE,
        payload: filling
    }
}

const reducer = (state=initialState, action) => {
    switch(action.type) {        
        case FILL_UPDATE:
            // return {
            //     ...state,
            //     ingredients: {
            //         // ...state.ingredients,
            //         ...state.ingredients,
            //         filling: action.payload
            //     }
            // }
            return produce(state, (draft) => {
                draft.ingredients.filling = action.payload;
            })
        default:
            return state;
    }
}

const store = redux.createStore(reducer);

console.log('Initial State', store.getState());

const unsubscribe = store.subscribe(() => {
    console.log('Updated State', store.getState());
})

store.dispatch(updateFill('Grilled Veggiees and Cheese'));
unsubscribe();