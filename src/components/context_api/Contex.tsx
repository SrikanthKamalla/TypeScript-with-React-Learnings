import UserContext from "./createContext";

type ContexProverProps = {
  children: React.ReactNode;
};

const ContextProvider = ({ children }: ContexProverProps) => {
  const user = {
    name: "Srikanth",
    email: "srikanth@gmail.com",
  };
  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
};
export default ContextProvider;
