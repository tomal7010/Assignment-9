import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { Link } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Loading from "./Loading";

const Profile = () => {
  const { user } = useContext(AuthContext);

  const [loading, setLoading] = useState(true);////

  useEffect(() => {
    if (user) {
      
      setTimeout(() => setLoading(false), 1000);
    }
  }, [user]);

  if (loading) {
    return <Loading />; 
  }

  return (
    <div>

      <Navbar></Navbar>

    <div className="text-center mt-10 ">
      <h1 className="text-2xl font-bold">My Profile</h1>

<div className="flex justify-center items-center p-5 ">
  <div className="card bg-base-100 w-96 shadow-sm">
    <figure className=" px-10">
      <img src={user?.photoURL} alt="Profile" className="w-32 h-32 rounded-full mx-auto my-4" />
    </figure>
    <div className="card-body items-center text-center">
      <h2 className="card-title"><strong>Name:</strong> {user?.displayName}</h2>
      <p><strong>Email:</strong> {user?.email}</p>
      <div className="card-actions">
        <Link to="/update-profile">
          <button className="btn btn-primary">Update Profile</button>
        </Link>
      </div>
    </div>
  </div>
</div>
</div>  
<Footer></Footer>
    </div>
  );
};

export default Profile;
