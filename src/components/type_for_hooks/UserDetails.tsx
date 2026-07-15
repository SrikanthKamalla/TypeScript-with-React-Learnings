import { useState } from "react";

type UserType = {
  name: string;
  email: string;
};

const UserDetails = () => {
  const [user, setUser] = useState<UserType | null>(null);

  const handleLogOut = () => {
    setUser(null);
  };

  const handleLogIn = () => {
    setUser({
      name: "Srikanth",
      email: "srikanth@gmail.com",
    });
  };
  return (
    <>
      <p>User name is {user?.name}</p>
      <p>User email is {user?.email}</p>
      <br />
      <button onClick={handleLogIn}>LogIn</button>
      <button onClick={handleLogOut}>LogOut</button>
    </>
  );
};

export default UserDetails;
