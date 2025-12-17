import React, { useContext } from 'react'
import { NavLink, useParams } from 'react-router-dom'
import { UserContext } from './UserContext';

const Read = () => {
  const { id } = useParams();
  const { userData, setUserData} = useContext(UserContext);

  const user = userData.find(
    (item) => item.id === id
  )

  if(!user){
    return (
      <div className="post-wrapper">
        <h2 className="page-title">User Not Found</h2>
        <NavLink to="/" className="back-btn">
          ← Back
        </NavLink>
      </div>
    );
  }
  return (
    <div className="post-wrapper">
      <div className="custom-form">
        <h2 className="form-title">User Details</h2>

        <div className="detail-row">
          <span>Name</span>
          <p>{user.name}</p>
        </div>

        <div className="detail-row">
          <span>Username</span>
          <p>{user.username}</p>
        </div>

        <div className="detail-row">
          <span>Email</span>
          <p>{user.email}</p>
        </div>

        <div className="detail-row">
          <span>Phone</span>
          <p>{user.phone}</p>
        </div>

        <div className="detail-row">
          <span>Website</span>
          <p>{user.website}</p>
        </div>

        <div className="form-actions">
          <NavLink to="/" className="back-btn">
            ← Back
          </NavLink>

          <NavLink to={`/create/${user.id}`} className="btn-action edit-btn">
            Edit
          </NavLink>
        </div>
      </div>
    </div>
  )
}

export default Read
