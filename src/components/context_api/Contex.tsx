import UserContext from "./createContext";

type ContextProviderProps = {
  children: React.ReactNode;
};

const ContextProvider = ({ children }: ContextProviderProps) => {
  const user = {
    name: "Srikanth",
    email: "srikanth@gmail.com",
  };
  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
};
export default ContextProvider;
