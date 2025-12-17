import React, { useContext } from "react";
import { deleteUserData} from "./PostApi";
import { NavLink } from "react-router-dom";
import Create from "./Create";
import { UserContext } from "./UserContext";

const Home = () => {
  const { userData, setUserData } = useContext(UserContext);

  

  const handleDelete = async (id) => {
    try {
      const res = await deleteUserData(id);
      if (res.status === 200 || res.status === 204) {
        const updateData = userData.filter((item) => String(item.id) != String(id));
        setUserData(updateData);
      } else {
        console.log("Failed to delete data", res.error);
      }
    } catch (error) {
      console.group(error.message);
    }
  };

  

  return (
    <div className="post-wrapper vh-100">
      <div className="post-container">
        <div className="form-actions header-bar">
          <h1 className="page-title">List of Users</h1>

          <NavLink to="/create" className="btn-action add-btn">
            + Add User
          </NavLink>
        </div>

        <table className="user-table">
          <thead>
            <tr>
              <th>Sr.no.</th>
              <th>Name</th>
              <th>Username</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Website</th>
              <th style={{ textAlign: "center" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {userData.map((data, index) => (
              <tr key={data.id}>
                <td>{index + 1}</td>
                <td>{data.name}</td>
                <td>{data.username}</td>
                <td>{data.email}</td>
                <td>{data.phone}</td>
                <td>{data.website}</td>
                <td className="action-cell">
                  <NavLink to={`/read/${data.id}`} className="btn-action view-btn">View</NavLink>
                  <NavLink to={`/create/${data.id}`} className="btn-action edit-btnM">Edit</NavLink>
                  <button
                    className="btn-action delete-btn"
                    onClick={() => handleDelete(data.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Home;
