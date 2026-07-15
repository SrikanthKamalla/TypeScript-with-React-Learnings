type StatusProps = {
  status: "error" | "success" | "loading";
};
const Status = (props: StatusProps) => {
  let message;

  if ((props.status == "error")) {
    message = "Error occured!";
  } else if ((props.status == "success")) {
    message = "updated successfully";
  } else {
    message = "Loading";
  }
  return (
    <>
      <h2>{message}</h2>
    </>
  );
};

export default Status;
