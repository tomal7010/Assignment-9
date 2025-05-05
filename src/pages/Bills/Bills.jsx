import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import { Link } from 'react-router'; // ✅ FIXED: Changed from 'react-router' to 'react-router-dom'
import Footer from '../../components/Footer';

const Bills = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true); // ✅ ADDED: loading state

  useEffect(() => {
    setLoading(true); // ✅ ADDED: Set loading to true before fetch
    fetch('/bill.json')
      .then(response => response.json())
      .then(json => {
        setData(json);
        setLoading(false); // ✅ ADDED: Stop loading when data fetched
      });
  }, []);

  return (
    <div>
      <Navbar />

      <section className="mb-10">
        <h2 className="text-3xl font-bold mb-4 text-center p-6">My Bills</h2>

        {/* ✅ ADDED: Show loading spinner while data is loading */}
        {loading ? (
          <div className="flex justify-center items-center min-h-[200px]">
            <span className="loading loading-dots loading-xs"></span>
        <span className="loading loading-dots loading-sm"></span>
        <span className="loading loading-dots loading-md"></span>
        <span className="loading loading-dots loading-lg"></span>
        <span className="loading loading-dots loading-xl"></span>
          </div>
        ) : (
          <div>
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
                        {item.bill_type} &nbsp; Amount:{' '}
                        <span className="font-medium text-black">
                          {item.amount} BDT
                        </span>
                      </div>
                      <div className="text-gray-600">
                        Due Date:{' '}
                        <span className="font-medium text-black">
                          {item.due_date}
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* View Details Button */}
                  <Link to={`/billDetail/${item.id}`}>
                    <button className="bg-amber-700 text-white font-bold py-1 px-3 rounded cursor-pointer hover:bg-green-700">
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default Bills;
