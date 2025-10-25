import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from './productSlice';

function ProductView() {
    const product = useSelector((state) => state.product);
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(fetchProducts());
    }, []);
  return (
    <div>
        <h2>List of Product Titles</h2>
        {product.loading && <h2>Loading...</h2>}
        {!product.loading && product.error && <h2>Error {product.error}</h2>}
        {product.products.map((item) => <p>{item}</p>)}
    </div>
  )
}

export default ProductView