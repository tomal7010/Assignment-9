import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Footer from '../../components/Footer';
import Navbar from '../../components/Navbar';

const BillDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bill, setBill] = useState(null);
  const [isPaid, setIsPaid] = useState(false);
  const [balance, setBalance] = useState(10000);

  useEffect(() => {
    fetch('/bill.json')
      .then(res => res.json())
      .then(data => {
        const found = data.find(b => b.id === parseInt(id));
        setBill(found);
      });
  }, [id]);

  const handlePay = () => {
    if (isPaid) {
      //toast.warn('Already Paid!');
      return;
    }

    if (bill.amount > balance) {
      toast.error('Insufficient Balance!');
      return;
    }

    setIsPaid(true);
    setBalance(prev => prev - bill.amount);
    //toast.success('Payment Successful!');


    setTimeout(() => {
      navigate('/bills'); // ✅ Auto redirect after toast
    }, 2000);


  };

  if (!bill) return (
    <div className="flex items-center justify-center h-screen ">
      <div className="flex gap-2">
        <span className="loading loading-dots loading-xs"></span>
        <span className="loading loading-dots loading-sm"></span>
        <span className="loading loading-dots loading-md"></span>
        <span className="loading loading-dots loading-lg"></span>
        <span className="loading loading-dots loading-xl"></span>
      </div>
    </div>
  );

  return (

    <div>

      <Navbar></Navbar>

    <div className="p-10">
      <ToastContainer position="top-center" autoClose={2000} />
      <h2 className="text-center text-2xl font-bold mb-4">Available Balance: <span className="text-green-600">{balance} BDT</span></h2>

      <div className="flex flex-col md:flex-row items-center border rounded-lg p-6 shadow-md bg-white max-w-xl mx-auto">
        <div className="relative w-60 h-40 flex justify-center items-center">
          <img
            src={bill.icon}
            alt={bill.organization}
            className="object-contain h-full w-full"
          />
        </div>

        <div className="mt-4 md:mt-0 md:ml-6 text-left space-y-2">
          <h2 className="font-bold text-lg">{bill.organization}</h2>
          <p className="italic">{bill.bill_type} Bill</p>
          <p>Amount: <span className='font-bold'>{bill.amount} BDT</span></p>
          <p>Due Date: {bill.due_date}</p>
          <button
            onClick={handlePay}
            
            className="mt-2 px-4 py-2 rounded text-white font-semibold  bg-amber-700 hover:bg-green-700 cursor-pointer"
          >
            {isPaid ? 'Paid' : 'Pay Bill'}
          </button>
        </div>
      </div>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default BillDetail;
