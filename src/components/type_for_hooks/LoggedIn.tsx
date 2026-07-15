import { useState } from "react";
//basic and it using type inference for isLoggedIn state
// we given default value as false so its considered type as boolean
const LoggedIn = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const handleLogin = () => {
    setIsLoggedIn(true);
  };
  const handleLogOut = () => {
    setIsLoggedIn(false);
  };
  return (
    <>
      {isLoggedIn ? "Hello Srikanth" : "Hello Guest"}
      <button onClick={handleLogin}>Login</button>
      <button onClick={handleLogOut}>LogOut</button>
    </>
  );
};

export default LoggedIn;
