import Button from "./Button";
import Container from "./Container";
import Greet from "./Greet";
import GreetObj from "./GreetObj";
import GreetObjList from "./GreetObjList";
import Input from "./input";
import Oscar from "./Oscar";
import Placeholder from "./Placeholder";
import Status from "./Status";

const PropsType = () => {
  const handleClick = (
    event: React.MouseEvent<HTMLButtonElement>,
    id: number,
  ) => {
    console.log("handleClick", event, id);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // setInput(e=>setInput(e.target.value))
    console.log(e.target.value);
  };
  return (
    <>
      <Greet name={"Srikanth Kamalla"} />

      <br />
      <GreetObj name={{ firstName: "Srikanth", lastName: "Kamalla" }} />
      <br />

      <GreetObjList
        names={[
          {
            firstName: "Srikanth",
            lastName: "Kamalla",
          },
          {
            firstName: "Viswas",
            lastName: "PSVK",
          },
          {
            firstName: "Srinivas",
            lastName: "Dappu",
          },
        ]}
      />

      <br />

      <Status status="loading" />

      <br />

      <Placeholder>Placeholder text</Placeholder>

      <br />

      <Oscar>
        <Placeholder>Oscar goes to Srikanth</Placeholder>{" "}
      </Oscar>

      <br />

      <Button handleClick={handleClick} />

      <br />
      <br />
      <Input value="" handleChange={handleChange} />
      <br />
      <br />
      <Container
        styles={{ width: "100px", height: "20px", border: "10px solid black" }}
      />
      <br />
    </>
  );
};
export default PropsType;
