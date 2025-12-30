import { Component } from "react";


export class Counter extends Component{
    constructor(){
        super()
        this.state={
            count:0
        }
    }
    incremnet=()=>{
        this.setState({
            count:this.state.count+1
        })
    }

    decremnet=()=>{
        this.setState({
            count:this.state.count-1
        })
    }
    reset=()=>{
        this.setState({
            count:0 
        })
    }

    render() {
    return (
      <div >
        <h1>Counter App</h1>
        <h2>{this.state.count}</h2>
        <div>
          <button onClick={this.incremnet} >+</button>
          <button onClick={this.decremnet} >-</button>
          <button onClick={this.reset} >Reset</button>
        </div>
      </div>
    );
  }

}