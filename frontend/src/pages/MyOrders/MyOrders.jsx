import React, { useContext, useEffect, useState } from 'react';
import './MyOrders.css';
import axios from 'axios';
import { StoreContext } from '../../Context/StoreContext';
import { assets } from '../../assets/assets';
import { toast } from 'react-toastify';

const MyOrders = () => {
  const [data, setData] = useState([]);
  const { url, token, currency } = useContext(StoreContext);

  const fetchOrders = async () => {
    try {
      const response = await axios.post(url + "/api/order/userorders", {}, { headers: { token } });
      setData(response.data.data);
    } catch (error) {
      toast.error("Error fetching orders");
      console.error("Error fetching orders:", error);
    }
  };

  const handleCancelOrder = async (orderId) => {
    
    try {
      const response = await axios.post(`${url}/api/order/cancel`, { orderId });
      if (response.data.success) {
        toast.success("Order canceled successfully");
        fetchOrders(); 
      } else {
        toast.error("Error canceling order");
      }
    } catch (error) {
      toast.error("Error canceling order");
      console.error("Error canceling order:", error);
    }
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  return (
    <div className='my-orders'>
      <h2>My Orders</h2>
      <div className="container">
        {data.map((order, index) => (
          <div key={index} className='my-orders-order'>
            <img src={assets.parcel_icon} alt="" />
            <p>{order.items.map((item, index) => {
              return index === order.items.length - 1
                ? `${item.name} x ${item.quantity}`
                : `${item.name} x ${item.quantity}, `;
            })}</p>
            <p>{currency}{order.amount}.00</p>
            <p>Items: {order.items.length}</p>
            <p><span>&#x25cf;</span> <b>{order.status}</b></p>
            <button onClick={fetchOrders}>Track Order</button>
            <button className='cancel-btn'
              onClick={() => handleCancelOrder(order._id)}
              disabled={order.status === "Canceled"} // Disable if already canceled
              style={{ backgroundColor: order.status === "Canceled" ? 'gray' : 'red', color: 'white',padding : "4px 10px" }}
            >
              {order.status === "Canceled" ? 'Order Canceled' : 'Cancel Order'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;