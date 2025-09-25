
import Counter from './Counter'
import Batsman from './batsman'
import Bowler from './Bowler'
import './App.css'

function App() {
  function handleClick(){
    alert('I am clicked')
  }
  
  const handleClick3 = () => {
      alert('clicked 3')
  }

  return (
    <>
     
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Bowler></Bowler>
      <Counter></Counter>


      {/* <button onClick="handleClick()">Click me</button> */}
      <button onClick={handleClick}>Click me</button>
      <button onClick={function handleClick2(){
        alert('clicked 2')
      }}>Click me</button>

      <button onClick={handleClick3}>click me 3</button>
     <button onClick={() => alert('click 4')}>
      Click me 4
     </button>
     {/* <button onClick={() => handleAdd5(10)}>Click Add 5</button> */}
     
    </>
    
    
  )
}

export default App
