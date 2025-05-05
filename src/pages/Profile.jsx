import React, { useEffect, useState } from 'react';

const Profile = () => {
  const [user, setUser] = useState({});

  useEffect(() => {
    // Example: load user from localStorage or API
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  if (!user.name) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-dots loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center w-full max-w-sm">
        <img
          src={user.photo || 'https://i.pravatar.cc/150?img=12'}
          alt="User"
          className="w-32 h-32 rounded-full mx-auto mb-4 shadow-md border"
        />
        <h2 className="text-xl font-bold mb-2">{user.name}</h2>
        <p className="text-gray-600">{user.email}</p>
      </div>
    </div>
  );
};

export default Profile;
