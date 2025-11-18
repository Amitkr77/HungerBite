import React, { useEffect, useState } from 'react';
import './Orders.css';
import { toast } from 'react-toastify';
import axios from 'axios';
import { assets, url, currency } from '../../assets/assets';

const Order = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false); // Loading state
  const [updatingOrderId, setUpdatingOrderId] = useState(null); // To track which order is being updated

  const fetchAllOrders = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${url}/api/order/list`);
      if (response.data.success) {
        setOrders(response.data.data.reverse());
      } else {
        toast.error("Error fetching orders");
      }
    } catch (error) {
      toast.error("Error fetching orders");
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const statusHandler = async (event, orderId) => {
    setUpdatingOrderId(orderId); // Set updating order id to show loading indicator
    try {
      const response = await axios.post(`${url}/api/order/status`, {
        orderId,
        status: event.target.value
      });
      if (response.data.success) {
        // Optimistically update the state
        setOrders((prevOrders) =>
          prevOrders.map((order) =>
            order._id === orderId
              ? { ...order, status: event.target.value }
              : order
          )
        );
      } else {
        toast.error("Error updating order status");
      }
    } catch (error) {
      toast.error("Error updating order status");
      console.error("Error updating order status:", error);
    } finally {
      setUpdatingOrderId(null); // Reset updating order id
    }
  };

  const handleCancelOrder = async (orderId) => {
    setUpdatingOrderId(orderId); // Set updating order id to show loading indicator
    try {
      const response = await axios.post(`${url}/api/order/cancel`, { orderId });
      
      console.log('Cancel Order Response:', response); // Log the response for debugging
  
      if (response.data.success) {
        toast.success("Order canceled successfully");
  
        // Optimistically update the state to reflect cancellation
        setOrders((prevOrders) =>
          prevOrders.map((order) =>
            order._id === orderId ? { ...order, status: 'Canceled' } : order
          )
        );
      } else {
        toast.error(response.data.message || "Error canceling order"); // Show the message from the response
      }
    } catch (error) {
      toast.error("Error canceling order");
      console.error("Error canceling order:", error); // Log the full error
    } finally {
      setUpdatingOrderId(null); // Reset updating order id
    }
  };
  

  useEffect(() => {
    fetchAllOrders();
  }, []);

  return (
    <div className='order add'>
      <h3>Order Page</h3>
      {loading ? (
        <p>Loading orders...</p> // Show loading state
      ) : (
        <div className="order-list">
          {orders.map((order, index) => (
            <div key={order._id} className='order-item'>
              <img src={assets.parcel_icon} alt="" />
              <div>
                <p className='order-item-food'>
                  {order.items.map((item, idx) => {
                    return `${item.name} x ${item.quantity}${idx === order.items.length - 1 ? '' : ', '}`;
                  })}
                </p>
                <p className='order-item-name'>{`${order.address.firstName} ${order.address.lastName}`}</p>
                <div className='order-item-address'>
                  <p>{order.address.street + ","}</p>
                  <p>{`${order.address.city}, ${order.address.state}, ${order.address.country}, ${order.address.zipcode}`}</p>
                </div>
                <p className='order-item-phone'>{order.address.phone}</p>
              </div>
              <p>Items : {order.items.length}</p>
              <p>{currency}{order.amount}</p>
              <select 
                onChange={(e) => statusHandler(e, order._id)} 
                value={order.status} 
                disabled={updatingOrderId === order._id} // Disable if updating
              >
                <option value="Food Processing">Food Processing</option>
                <option value="Out for delivery">Out for delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
              <button
                onClick={() => handleCancelOrder(order._id)}
                disabled={order.status === "Canceled" || updatingOrderId === order._id} // Disable if already canceled or updating
                style={{ backgroundColor: order.status === "Canceled" ? 'gray' : 'red', color: 'white' }}
              >
                {order.status === "Canceled" ? 'Order Canceled' : 'Cancel Order'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Order;
