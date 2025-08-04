import React, {createContext, useState} from 'react';

const UserContext = createContext();

const UserProvider = ({children}) => {
  const [userId, setUserId] = useState(null);

  // Your user-related state and functions go here

  return (
    <UserContext.Provider value={{userId, setUserId}}>
      {children}
    </UserContext.Provider>
  );
};

export {UserContext, UserProvider};
