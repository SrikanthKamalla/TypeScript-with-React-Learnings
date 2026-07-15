type InputProps = {
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value:string
};

const Input = ({ handleChange,value }: InputProps) => {
  return <input value={value} onChange={(e) => handleChange(e)}></input>;
};

export default Input;
