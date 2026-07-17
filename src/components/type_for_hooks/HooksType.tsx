import { useContext } from "react";
import Counter from "./Counter";
import LoggedIn from "./LoggedIn";
import UserDetails from "./UserDetails";
import UserContext from "../context_api/createContext";
import UseRef from "./UseRef";

const HooksType = () => {
  const user = useContext(UserContext);
  console.log(user);

  return (
    <>
      <LoggedIn />
      <UserDetails />
      <Counter />
      <h4>
        {user.name} {user.email}
      </h4>
      <br />
      <br />
      <UseRef />
    </>
  );
};

export default HooksType;
