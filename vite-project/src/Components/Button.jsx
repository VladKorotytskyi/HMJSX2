import React from "react";

export class ButtonFn extends React.Component{
    handleClick(){
        console.log('Як справи Іван?')
    }
    render(){
        return <button onClick={this.handleClick}>Click</button>
    }
}