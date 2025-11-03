import React from 'react';
import { api } from '../api';

export default function Payment(){
  const buy = async () => {
    try {
      const res = await api.post('/payment/create', { amount: 199 });
      window.open(res.data.order.paymentLink, '_blank');
      alert('Mock order created. Complete payment in new tab (sandbox).');
    } catch (err) {
      alert('Payment creation failed');
    }
  };

  return (
    <div className="card">
      <h3>Buy Premium Access</h3>
      <button onClick={buy}>Pay ₹199 (Mock)</button>
    </div>
  );
}
