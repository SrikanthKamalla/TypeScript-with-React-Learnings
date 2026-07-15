type ButtonProps = {
  handleClick: (event:React.MouseEvent<HTMLButtonElement>,id:number) => void;
};

const Button = ({ handleClick }: ButtonProps) => {
    const id=10;
    return <button onClick={event=>handleClick(event,id)}>click button</button>;
};

export default Button;
