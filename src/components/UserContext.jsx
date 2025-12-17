import { createContext, useEffect, useState } from "react";
import { getUserData } from "./PostApi";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userData, setUserData] = useState([]);

  const getUserAllData = async () => {
    const res = await getUserData();
    setUserData(res.data);
  };

  useEffect(() => {
    getUserAllData();
  }, []);

  return (
    <UserContext.Provider value={{ userData, setUserData }}>
      {children}
    </UserContext.Provider>
  );
};
