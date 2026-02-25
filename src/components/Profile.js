import React, { useEffect, useState } from "react";
import axios from "axios";
import AuthService from "../services/AuthService";

function Profile() {

  const [profile, setProfile] = useState({});

  useEffect(() => {

    const user = AuthService.getCurrentUser();

    axios.get(`http://localhost:8081/api/users/profile/${user.id}`)
      .then(res => setProfile(res.data));

  }, []);

  return (

    <div className="container mt-4">

      <h2>User Profile</h2>

      <p><b>Name:</b> {profile.name}</p>

      <p><b>Email:</b> {profile.email}</p>

      <p><b>Role:</b> {profile.role}</p>

      <p><b>Total Projects:</b> {profile.totalProjects || profile.totalReviewed}</p>

    </div>

  );

}

export default Profile;

