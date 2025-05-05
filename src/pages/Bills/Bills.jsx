import React, {  useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import { Link } from 'react-router';

const Bills = () => {
    const [data, setData] = useState([]);
    useEffect(() => {
        fetch('/bill.json') 
          .then(response => response.json())
          .then(json => setData(json));
      }, []);


    return (
        <div>

            <Navbar></Navbar>

           

<section className="mb-10">
        <h2 className="text-3xl font-bold mb-4 text-center p-6">My Bills</h2>
            <div >
      {data.map((item, index) => (
        <div key={index}>

<div className="flex items-center justify-between bg-gradient-to-b from-white to-purple-100 p-10 rounded-lg shadow-md w-full ">
      <div className="flex items-center space-x-4">
        {/* Logo */}
        <img
          src={item.icon} 
          alt="Logo"
          className="w-10 h-10 rounded-full object-cover"
        />
        {/* Bill Info */}
        <div className="text-2xl flex gap-4">
          <div className="font-semibold">{item.organization}</div>
          <div className="text-gray-600">
          {item.bill_type} &nbsp; Amount: <span className="font-medium text-black">{item.amount} BDT</span>
          </div>
          <div className="text-gray-600">
            Due Date: <span className="font-medium text-black">{item.due_date}</span>
          </div>
        </div>
      </div>
      {/* View Details Button */}
      <Link to={`/billDetail/${item.id}`}>
      <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-1 px-3 rounded">
        View Details
      </button>
      </Link>
    </div>




        </div>
      ))}
    </div>
    </section>


        </div>
    );
};

export default Bills;