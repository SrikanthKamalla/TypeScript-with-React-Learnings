type PlaceholderProps = {
  children: string;
};

const Placeholder = (props: PlaceholderProps) => {
  return <h1>{props.children}</h1>;
};

export default Placeholder;
 