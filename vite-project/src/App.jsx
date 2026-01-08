import './App.css'
import { GreetingFn } from "./Components/Greeting";
import { MessageFn } from "./Components/Message";
import { ButtonFn } from "./Components/Button";

function App() {

  return (
    <>
      <GreetingFn name='Іван'/>
      <MessageFn text = 'Це просто Іван:)'/>
      <ButtonFn/>
    </>
  )
}

export default App
