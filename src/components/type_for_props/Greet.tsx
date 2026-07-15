type GreetProps = {
  name: string;
  language?: string;
};

const Greet = (props: GreetProps) => {
  return <h4>Hello {props.name}, All the best for learning Typescript!</h4>;
};
export default Greet;
