import { Counter } from "./Components/Counter"
import { EventBinding1 } from "./Components/EventBinding1"
import { EventBinding2 } from "./Components/EventBinding2"
import { EventBinding3 } from "./Components/EventBinding3"
import { EventBinding4 } from "./Components/EventBinding4"

function App() {
 
  return (
    <>
    <h1
  style={{
    textAlign: "center",
    backgroundColor: "#222",
    color: "white",
    padding: "12px 0",
    margin: "0",
    fontSize: "28px",
    letterSpacing: "1px"
  }}
>
  My Fav. Caption
</h1>
     <EventBinding1/>
     <hr style={{ border: "10px solid red" }} />

     <EventBinding2/>
     <hr style={{ border: "10px solid red" }} />

     <EventBinding3/>
     <hr style={{ border: "10px solid red" }} />
    <EventBinding4/>
    <hr style={{ border: "10px solid red" }} />
    <Counter/>
    </>
  )
}

export default App
