import "./App.css";
import ContextProvider from "./components/context_api/Contex";
import HooksType from "./components/type_for_hooks/HooksType";
// import PropsType from "./components/type_for_props/PropsType";

function App() {
  // const [input, setInput] = useState("");

  return (
    <div>
      <ContextProvider>
        {/* <PropsType /> */}
        <HooksType />
      </ContextProvider>
    </div>
  );
}

export default App;
