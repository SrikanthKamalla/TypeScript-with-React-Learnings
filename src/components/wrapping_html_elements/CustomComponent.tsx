import type CustomButton from "./CustomButton";

const CustomComponent = (props: React.ComponentProps<typeof CustomButton>) => {
  return <div>{props.variant}</div>;
};

export default CustomComponent;
