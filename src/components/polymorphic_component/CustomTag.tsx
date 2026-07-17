type CustomTagProps = {
  children: React.ReactNode;
  as: React.ElementType;
};

const CustomTag = ({ children, as }: CustomTagProps) => {
  const Component = as || "div";
  return <Component>{children}</Component>;
};

export default CustomTag;
