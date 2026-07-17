type HorizontalPositions = "left" | "center" | "right";

type VerticalPostions = "top" | "center" | "bottom";

type ToastProps = {
  position:
    | Exclude<`${HorizontalPositions}-${VerticalPostions}`, "center-center">
    | "center";
};

const Toast = ({ position }: ToastProps) => {
  return <div>Toast position is {position}</div>;
};

export default Toast;
