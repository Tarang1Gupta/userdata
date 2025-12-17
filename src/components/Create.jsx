import React, { useContext, useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { getUserById, postUserData, updateUserData } from "./PostApi";
import { UserContext } from "./UserContext";

const Create = () => {
  const { userId } = useParams();
  const { userData, setUserData } = useContext(UserContext);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    website: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const generateId = () => {
    return Math.random().toString(36).substring(2, 6); // b866 type
  };

  const addUserData = async () => {
    console.log(userData);
    const newUser = {
      id: generateId(), // ✅ string id
      ...formData,
    };

    const res = await postUserData(newUser);
    console.log(res);

    setUserData([...userData, newUser]);
    setFormData({
      name: "",
      username: "",
      email: "",
      phone: "",
      website: "",
    });

    navigate("/");
  };

  useEffect(() => {
    const fetchData = async () => {
      const res = await getUserById(userId);
      console.log(res);
      setFormData(res.data);
    };
    fetchData();
  }, [userId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (userId) {
      const res = await updateUserData(userId, formData);
      const updateList = userData.map((item) =>
        String(item.id) === String(userId) ? res.data : item
      );
      setUserData(updateList);
      console.log("Update", updateList);
      setFormData({
        name: "",
        username: "",
        email: "",
        phone: "",
        website: "",
      });
      navigate("/");
    } else {
      addUserData();
    }
  };

  return (
    <div>
      <form className="custom-form" onSubmit={handleSubmit}>
        <h2 className="form-title">Add / Edit User</h2>

        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>User Name</label>
          <input
            type="text"
            placeholder="Enter username"
            name="username"
            value={formData.username}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input
            type="text"
            placeholder="Enter phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Website</label>
          <input
            type="text"
            placeholder="Enter website"
            name="website"
            value={formData.website}
            onChange={handleChange}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            {userId !== undefined ? "Update" : "Save"}
          </button>

          <NavLink to={"/"} className="back-btn">
            ← Back
          </NavLink>
        </div>
      </form>
    </div>
  );
};

export default Create;
