import { useContext } from "react";
import Counter from "./Counter";
import LoggedIn from "./LoggedIn";
import UserDetails from "./UserDetails";
import UserContext from "../context_api/createContext";

const HooksType = () => {
  const user = useContext(UserContext);
  console.log(user);

  return (
    <>
      <LoggedIn />
      <UserDetails />
      <Counter />
      <h1>
        {user.name} {user.email}
      </h1>
    </>
  );
};

export default HooksType;
