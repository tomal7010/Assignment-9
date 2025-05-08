import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import { Link } from 'react-router'; 
import Footer from '../../components/Footer';

const Bills = () => {

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    setLoading(true); 
    fetch('/bill.json')
      .then(response => response.json())
      .then(json => {
        setData(json);
        setLoading(false); 
      });
  }, []);

  return (
    <div>
      <Navbar />

      <section className="mb-10">
        <h2 className="text-3xl font-bold mb-4 text-center p-6">My Bills</h2>

        {/* loading */}
        {loading ? (
          <div className='min-h-screen flex justify-center items-center'>
            

          <span className="loading loading-bars loading-xs"></span>
<span className="loading loading-bars loading-sm"></span>
<span className="loading loading-bars loading-md"></span>
<span className="loading loading-bars loading-lg"></span>
<span className="loading loading-bars loading-xl"></span>


      </div>
        ) : (
          <div className='grid grid-cols-1 gap-4 lg:grid-cols-4  '>
            {data.map((item, index) => (
              <div key={index}>

                <div>
                <div className="card bg-gray-100 w-auto h-96 shadow-sm ">
  <figure className="px-10 pt-10">
    <img
      src={item.icon}
      alt="Logo"
      className="rounded-xl" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">{item.organization}</h2>
    <p className="text-gray-600">{item.bill_type}</p>
    <p className="text-gray-600">Amount:{' '}<span className="font-medium text-black">{item.amount} BDT </span></p>
    <p className="text-gray-600">Due Date:{' '}<span className="font-medium text-black">{item.due_date}</span></p>

    <Link to={`/billDetail/${item.id}`}>
    <div className="card-actions">
      <button className="btn btn-primary hover:bg-green-700">View Details</button>
    </div>
    </Link>

  </div>
</div>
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