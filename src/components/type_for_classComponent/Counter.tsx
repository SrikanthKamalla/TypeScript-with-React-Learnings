import { Component } from "react";

type CounterProps = {
  message: string;
};

type CounterState = {
  count: number;
};

class Counter extends Component<CounterProps, CounterState> {
  state = {
    count: 0,
  };

  handleClick = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <>
        <h2>
          {this.props.message + " "}
          {this.state.count}
        </h2>
        <button onClick={this.handleClick}>Increase</button>
      </>
    );
  }
}

export default Counter;
