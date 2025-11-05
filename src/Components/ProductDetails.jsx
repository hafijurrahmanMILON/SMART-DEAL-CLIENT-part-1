import React, { useContext, useEffect, useRef, useState } from "react";
import { useLoaderData } from "react-router";
import { AuthContext } from "../Context/AuthContex";
import Swal from "sweetalert2";

const ProductDetails = () => {
  const { user } = useContext(AuthContext);
  const [bids, setBids] = useState([]);

  const { _id: productID } = useLoaderData();

  const bidModalRef = useRef(null);
  const handleShowModal = () => {
    bidModalRef.current.showModal();
  };

  const handleBidAction = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const bid = e.target.bid.value;
    console.log(productID, name, email, bid);
    const newBid = {
      product: productID,
      buyer_name: name,
      buyer_email: email,
      bid_price: bid,
      status: "pending",
    };
    fetch("http://localhost:3000/bids", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newBid),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("after posting bid:", data);
        bidModalRef.current.close();
        Swal.fire({
          position: "center",
          icon: "success",
          title: "Your bid has been placed",
          showConfirmButton: false,
          timer: 1500,
        });
        newBid._id = data.insertedId;
        const newBids = [...bids, newBid];
        newBids.sort((a, b) => b.bid_price - a.bid_price);
        setBids(newBids);
      });
  };

  useEffect(() => {
    fetch(`http://localhost:3000/bids/product-by-bid/${productID}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("bid for this product:", data);
        setBids(data);
      });
  }, [productID]);

  return (
    <div>
      {/* bid details */}
      <div>
        <div>
          <button onClick={handleShowModal} className="btn btn-primary">
            I want to bid this product
          </button>
          <dialog
            ref={bidModalRef}
            className="modal modal-bottom sm:modal-middle"
          >
            <div className="modal-box">
              <h3 className="font-bold text-lg">
                Give seller your offered price
              </h3>
              <form onSubmit={handleBidAction}>
                <fieldset className="fieldset">
                  <label className="label">Email</label>
                  <input
                    type="text"
                    className="input w-full"
                    defaultValue={user?.displayName}
                    name="name"
                    placeholder="Name"
                  />
                  <label className="label">Password</label>
                  <input
                    type="email"
                    className="input w-full"
                    readOnly
                    defaultValue={user?.email}
                    name="email"
                    placeholder="email"
                  />
                  <label className="label">Bid</label>
                  <input
                    type="number"
                    className="input w-full"
                    name="bid"
                    placeholder="Enter your bid amount"
                  />
                  <div>
                    <a className="link link-hover">Forgot password?</a>
                  </div>
                  <button className="btn btn-primary mt-4">
                    Place your bid
                  </button>
                </fieldset>
              </form>
              <div className="modal-action">
                <form method="dialog">
                  {/* if there is a button in form, it will close the modal */}
                  <button>Close</button>
                </form>
              </div>
            </div>
          </dialog>
        </div>
      </div>
      {/* bid collection */}
      <div>
        <h1 className="text-3xl font-semibold">
          Bid for this product:{" "}
          <span className="text-primary">{bids.length}</span>
        </h1>
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th> Serial no. </th>
                <th>Buyer Name</th>
                <th>Buyer Email</th>
                <th>Bid Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {/* row 1 */}
              {bids.map((bid, index) => (
                <tr>
                  <th>{index + 1}</th>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                            alt="Avatar Tailwind CSS Component"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{bid.buyer_name}</div>
                      </div>
                    </div>
                  </td>
                  <td>{bid.buyer_email}</td>
                  <td>{bid.bid_price}</td>
                  <th>
                    <button className="btn btn-ghost btn-xs">details</button>
                  </th>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
