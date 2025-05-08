import React, {  useEffect, useState } from 'react';
import { Link } from 'react-router';
import Loading from './Loading';
import bannerA from '../assets/billPay banner.png'
import bannerB from '../assets/banner2.jpg'
import bannerC from '../assets/banner3.jpg'
import bannerD from '../assets/banner4.jpg'

import DESCO from '../assets/desco.png'
import Tista from '../assets/titas.png'
import Link3 from '../assets/link3.png'
import WASA from '../assets/wasa.png'

import Electricity from '../assets/electricity.png'
import Gas from '../assets/gas.png'
import Internet from '../assets/internet.png'
import Tuition from '../assets/tuition.png'

import Secure from '../assets/secure-payment.png'
import Trusted from '../assets/Trusted.png'
import Manage from '../assets/manage.png'



const Home = () => {


    const [data, setData] = useState([]);

    const [loading, setLoading] = useState(true);//////
    

    /*useEffect(() => {
      fetch('/rating.json') 
        .then(response => response.json())
        .then(json => 
          setData(json));
        
    
        
    }, []);*/


    useEffect(() => {
      fetch('/rating.json')
        .then(response => response.json())
        .then(json => {
          setData(json);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }, []);
  
    if (loading) {
      return <Loading />;
    }


    


  return (

    
    <div className="space-y-10 p-5 ">



      {/* Hero Section */}
      <div className="carousel w-full h-80">
  <div id="slide1" className="carousel-item relative w-full">
    <img
      src={bannerA}
      className="w-full" />



{/* Text Overlay */}
<div className="absolute inset-0 bg-opacity-50 flex flex-col items-center justify-center text-white text-center">
      <h2 className="text-4xl font-bold mb-2">Winter Savings</h2>
      <p className="text-lg">Highlight discounts, cashback, or energy-saving tips during winter.</p>
    </div>





    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide4" className="btn btn-circle">❮</a>
      <a href="#slide2" className="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide2" className="carousel-item relative w-full">
    <img
      src={bannerB}
      className="w-full" />


{/* Text Overlay */}
<div className="absolute inset-0 bg-opacity-50 flex flex-col items-center justify-center text-white text-center">
      <h2 className="text-4xl font-bold mb-2">Your Data, Always Safe</h2>
      <p className="text-lg">Highlight bank-level encryption, 2FA, and security certifications.</p>
    </div>



    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide1" className="btn btn-circle">❮</a>
      <a href="#slide3" className="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide3" className="carousel-item relative w-full">
    <img
      src={bannerC}
      className="w-full" />


{/* Text Overlay */}
<div className="absolute inset-0 bg-opacity-50 flex flex-col items-center justify-center text-white text-center">
      <h2 className="text-4xl font-bold mb-2">Pay On The Go</h2>
      <p className="text-lg">Promote the mobile app version (if applicable), with QR code and download links.</p>
    </div>



    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide2" className="btn btn-circle">❮</a>
      <a href="#slide4" className="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide4" className="carousel-item relative w-full">
    <img
      src={bannerD}
      className="w-full" />


{/* Text Overlay */}
<div className="absolute inset-0 bg-opacity-50 flex flex-col items-center justify-center text-white text-center">
      <h2 className="text-4xl font-bold mb-2">Track Your Spending</h2>
      <p className="text-lg">Let users view previous payments, monthly reports, and analytics.</p>
    </div>



    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide3" className="btn btn-circle">❮</a>
      <a href="#slide1" className="btn btn-circle">❯</a>
    </div>
  </div>
</div>

      {/* Organizations */}



      <section className="px-6">
        <h2 className="text-2xl font-semibold mb-4">Organizations</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
  <div className="flex flex-col items-center justify-center p-4 bg-gray-100 rounded">
    <img src={DESCO} alt="DESCO" className="w-10 h-10 mb-2" />
    <p className="text-sm font-medium">DESCO</p>
  </div>
  <div className="flex flex-col items-center justify-center p-4 bg-gray-100 rounded">
    <img src={Tista} alt="Tista" className="w-10 h-10 mb-2" />
    <p className="text-sm font-medium">Tista</p>
  </div>
  <div className="flex flex-col items-center justify-center p-4 bg-gray-100 rounded">
    <img src={Link3} alt="Link3" className="w-10 h-10 mb-2" />
    <p className="text-sm font-medium">Link3</p>
  </div>
  <div className="flex flex-col items-center justify-center p-4 bg-gray-100 rounded">
    <img src={WASA} alt="WASA" className="w-10 h-10 mb-2" />
    <p className="text-sm font-medium">WASA</p>
  </div>
</div>

      </section>


      {/* Bill Categories */}
      <section className="px-6">
        <h2 className="text-2xl font-semibold mb-4">Bill Categories</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
  <div className="flex flex-col items-center justify-center p-4 bg-gray-100 rounded">
    <img src={Electricity} alt="Electricity" className="w-10 h-10 mb-2" />
    <p className="text-sm font-medium">Electricity</p>
  </div>
  <div className="flex flex-col items-center justify-center p-4 bg-gray-100 rounded">
    <img src={Gas} alt="Gas" className="w-10 h-10 mb-2" />
    <p className="text-sm font-medium">Gas</p>
  </div>
  <div className="flex flex-col items-center justify-center p-4 bg-gray-100 rounded">
    <img src={Internet} alt="Internet" className="w-10 h-10 mb-2" />
    <p className="text-sm font-medium">Internet</p>
  </div>
  <div className="flex flex-col items-center justify-center p-4 bg-gray-100 rounded">
    <img src={Tuition} alt="Tuition" className="w-10 h-10 mb-2" />
    <p className="text-sm font-medium">Tuition</p>
  </div>
</div>

      </section>

      {/* Features */}

      <h2 className="text-2xl font-semibold mb-4">Features</h2>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center mt-12">
        <div>
          <img src={Secure} alt="Secure Payments" className="mx-auto w-14 h-14" />
          <h3 className="text-xl font-semibold mt-3">Secure Payments</h3>
          <p className="text-gray-500 text-sm">Pay your bills securely with encrypted connections.</p>
        </div>
        <div>
          <img src={Trusted} alt="What Our Arena Say" className="mx-auto w-14 h-14" />
          <h3 className="text-xl font-semibold mt-3">What Our Arena Say</h3>
          <p className="text-gray-500 text-sm">Trusted by thousands across the country.</p>
        </div>
        <div>
          <img src={Manage} alt="Manage Your Bills" className="mx-auto w-14 h-14" />
          <h3 className="text-xl font-semibold mt-3">Manage Your Bills</h3>
          <p className="text-gray-500 text-sm">Track, pay, and manage all your utilities in one place.</p>
        </div>
      </section>


      {/* Testimonials */}




      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4 text-center p-6">What Our Users Say</h2>

            <div className='grid grid-cols-2 gap-4 lg:grid-cols-4'>
      {data.map((item, index) => (
        <div key={index} className="bg-gray-100 p-4 rounded">
        <div className="text-2xl">👤</div>
        <h3 className="font-semibold mt-2">{item.name}</h3>
        <p className="text-sm text-gray-500">{item.comment}</p>
      </div>
      ))}
    </div>
    </section>




     

      {/* Call to Action */}
      <section className="px-6 py-10 text-center bg-gray-100">
        <h2 className="text-2xl font-bold mb-2">Start Paying Your Bills Today</h2>
       <Link to='/auth/register'><button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 cursor-pointer">Register</button></Link>
      </section>

      
      

    </div>
  );
};


;

export default Home;
