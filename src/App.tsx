import "./App.css";
import ContextProvider from "./components/context_api/Contex";
import List from "./components/generics/List";
import CustomTag from "./components/polymorphic_component/CustomTag";
import NumberCheck from "./components/restricting_props/NumberCheck";
import Toast from "./components/template_literals/Toast";
import Counter from "./components/type_for_classComponent/Counter";
import HooksType from "./components/type_for_hooks/HooksType";
import CustomButton from "./components/wrapping_html_elements/CustomButton";
import CustomComponent from "./components/wrapping_html_elements/CustomComponent";
// import PropsType from "./components/type_for_props/PropsType";

function App() {
  // const [input, setInput] = useState("");

  return (
    <div>
      <ContextProvider>
        {/* <PropsType /> */}
        <HooksType />
        <Counter message="Count value is" />
      </ContextProvider>
      <br />
      <br />
      {/* Generics */}
      {/* <List list={[1, 2, 3, 4]} onClick={(item) => console.log(item)} />
      <List list={["1", "2", "3", "4"]} onClick={(item) => console.log(item)} /> */}
      <List
        list={[{ key: "1" }, { key: "2" }, { key: "3" }, { key: "4" }]}
        onClick={(item) => console.log(item)}
      />
      <br />
      <br />
      {/* restrict props */}
      <NumberCheck
        value={0}
        isZero
        isPositive={undefined as never}
        isNegative={undefined as never}
      />
      <br />
      <br />
      {/* template litrals */}
      <Toast position="right-bottom" />
      <br />
      <br />
      {/* // wrapping html elements */}
      <CustomButton
        variant={"primary"}
        onClick={() => console.log("button clicked")}
      >
        Click here
      </CustomButton>

      <CustomComponent variant={"primary"}>hjgfgf</CustomComponent>

      <br />
      <br />
      <br />
      <CustomTag as="h2">Iam H2</CustomTag>
      <CustomTag as="h3">Iam H3</CustomTag>
      <CustomTag as="h4">Iam H4</CustomTag>
      <CustomTag as="p">Iam p</CustomTag>
      <CustomTag as="label">Iam label</CustomTag>
    </div>
  );
}

export default App;
