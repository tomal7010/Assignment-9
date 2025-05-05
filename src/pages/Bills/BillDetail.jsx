import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';

const BillDetail = () => {
    const { id } = useParams();
  const [bill, setBill] = useState(null);

  useEffect(() => {
    fetch('/bill.json')
      .then(res => res.json())
      .then(data => {
        const found = data.find(b => b.id === parseInt(id));
        setBill(found);
      });
  }, [id]);


  if (!bill) return <div  >
<div>
<span className="loading loading-dots loading-xs"></span>
<span className="loading loading-dots loading-sm"></span>
<span className="loading loading-dots loading-md"></span>
<span className="loading loading-dots loading-lg"></span>
<span className="loading loading-dots loading-xl"></span>
</div>
  </div>;

  return (

    <div className="p-10">

      

      <div className="flex flex-col md:flex-row items-center border rounded-lg p-6 shadow-md bg-white max-w-xl mx-auto">
      
      <div className="relative w-60 h-40 flex justify-center items-center ">
        <img
          src={bill.icon}
          alt={bill.organization}
          className="object-contain h-full w-full"
        />
      </div>

      <div className="mt-4 md:mt-0 md:ml-6 text-left space-y-2">
        <h2 className="font-bold text-lg">{bill.organization}</h2>
        <p className="italic ">{bill.bill_type} Bill</p>
        <p >Amount:<span className='font-bold'> {bill.amount} BDT</span></p>
        <p>Due Date: {bill.due_date}</p>
        <button className="mt-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded">
          Pay Bill
        </button>
      </div>
    </div>




    </div>




  );
};

export default BillDetail;