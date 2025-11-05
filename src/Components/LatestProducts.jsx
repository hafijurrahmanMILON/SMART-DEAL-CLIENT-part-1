import React, { use } from 'react';
import ProductCard from './ProductCard';

const LatestProducts = ({LatestProductsPromise}) => {
    const products = use(LatestProductsPromise)
    console.log(products)
    return (
        <div>
            <h1 className='text-center font-bold text-5xl'>Recent <span className='text-primary'>Products</span></h1>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-12'>
                {
                    products.map(product=> <ProductCard key={product._id} product={product}></ProductCard>)
                }
            </div>
        </div>
    ); 
};

export default LatestProducts;