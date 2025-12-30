import { Component } from "react";
import dhoni from "../assets/dhoni.jpg";
import virat from "../assets/Kholi.jpg";

export class EventBinding1 extends Component {
  constructor() {
    super();
    this.state = {
      name: "MS Dhoni",
      Image: dhoni,
      name2: "",
      Image2: ""
    };
    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    this.setState({
      name2: "Virat Kohli",
      Image2: virat,
      hai:<h3 style={{ color: "green" }}>I like both of them ❤️</h3>
    });
  }

  render() {
    return (
      <div style={{ textAlign: "center"}}>
        <h2 style={{ backgroundColor: "yellow", color: "white" }}>
          My Favourite Cricketers
        </h2>

        <div >
            <h3>{this.state.name}</h3>
        <img src={this.state.Image} width="300" />

        <h3>{this.state.name2}</h3>
        <img src={this.state.Image2} width="300" />
        </div>

        <h1>{this.state.hai}</h1>

        

        <button onClick={this.handleClick}>Say Truth</button>
      </div>
    );
  }
}
