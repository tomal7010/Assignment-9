import { useContext, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { updateProfile } from "firebase/auth";
import { useNavigate } from "react-router";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const UpdateProfile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [name, setName] = useState(user?.displayName || "");
  const [photo, setPhoto] = useState(user?.photoURL || "");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateProfile(user, {
        displayName: name,
        photoURL: photo,
      });

      setUser({ ...user, displayName: name, photoURL: photo });
      setMessage("Profile updated successfully!");
      setTimeout(() => navigate("/profile"), 1000); 
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div>
        <Navbar></Navbar>

    <div className="flex justify-center items-center p-5">
      <div className="card w-full max-w-md bg-base-100 shadow-xl p-6">
        <h2 className="text-2xl font-semibold text-center mb-4">Update Profile</h2>
        <form onSubmit={handleUpdate}>
          <label className="label">Name</label>
          <input
            type="text"
            className="input input-bordered w-full mb-3"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label className="label">Photo URL</label>
          <input
            type="text"
            className="input input-bordered w-full mb-4"
            value={photo}
            onChange={(e) => setPhoto(e.target.value)}
          />

          {message && <p className="text-green-600 text-center">{message}</p>}

          <button type="submit" className="btn btn-neutral w-full mt-4">Update Information</button>
        </form>
      </div>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default UpdateProfile;
