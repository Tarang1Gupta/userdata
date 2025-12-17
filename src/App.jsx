import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import Create from "./components/Create";
import Read from "./components/Read";
import Update from "./components/Update";
import { UserProvider } from "./components/UserContext";

const App = () => {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<Create />} />                                                                                                       
          <Route path="/read/:id" element={<Read />} />
          <Route path="/create/:userId" element={<Create />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>                                                                                                           
  );
};

export default App;
