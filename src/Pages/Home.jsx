import React from "react";
import LatestProducts from "../Components/LatestProducts";

const LatestProductsPromise = fetch(
  "http://localhost:3000/latest-products"
).then((res) => res.json());
const Home = () => {
  return (
    <div>
      <h1>hello home</h1>
      <LatestProducts
        LatestProductsPromise={LatestProductsPromise}
      ></LatestProducts>
    </div>
  );
};

export default Home;
