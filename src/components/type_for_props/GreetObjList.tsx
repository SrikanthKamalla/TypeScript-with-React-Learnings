import GreetObj from "./GreetObj";
type GreetObjListProps = {
  names: {
    firstName: string;
    lastName: string;
  }[];
};
const GreetObjList = (props: GreetObjListProps) => {
  return (
    <>
      {props.names.map((name) => (
        <GreetObj name={name} />
      ))}
    </>
  );
};

export default GreetObjList;
