const createSlice = require('@reduxjs/toolkit').createSlice;
const createAsyncThunk = require('@reduxjs/toolkit').createAsyncThunk;
const axios = require('axios');

const initialState = {
    loading: false,
    products: [],
    error: ""
}

// createAsyncThunk(actionType, callback function)
// fetchProducts is action creator, it needs action type and payload
// action type is passed directly and action payload is returned from callback function we passed
const fetchProducts = createAsyncThunk('product/fetchProducts', () => {
    return axios.get('https://fakestoreapi.com/products')
    .then((res) => res.data.map((productsData) => productsData.title))
})

const productSlice = createSlice({
    name: 'product',
    initialState,
    extraReducers: (builder) => {
        // builder.addCase(action_creator_function, reducer_function)
        builder.addCase(fetchProducts.pending, (state) => {
            state.loading = true
        })
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            state.loading = false,
            state.products = action.payload
        })
        builder.addCase(fetchProducts.rejected, (state, action) => {
            state.loading = false,
            state.error = action.error.message
        })
    }
})

console.log(productSlice);

module.exports = productSlice.reducer;
module.exports.fetchProducts = fetchProducts;