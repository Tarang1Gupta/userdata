import React from 'react'
import axios from 'axios'

const api = axios.create({
    baseURL:"http://localhost:3000"
})

//Get Method

export const getUserData = () => {
    return api.get("/users");
}

//Delete Method
export const deleteUserData = (id) =>{
    return api.delete(`/users/${id}`);
}

//Post Method
export const postUserData = (post) =>{
    return api.post("/users", post)
}

//Put Method
export const updateUserData = (id, data) =>{
    return api.put(`/users/${id}`, data)
}

//GET user by id (Edit / View page ke liye)
export const getUserById = (id) => {
  return api.get(`/users/${id}`);
};