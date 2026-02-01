import { useRef } from "react";
// useRef is used to handle the native functionality or say N.F. ko handle karne ki facility provide karta hai.. 


function App2(){
  const title = useRef(null)
  const input = useRef(null)
  const test = ()=>{
  // title.current.style.color = 'red'
  // title.current.style.fontSize = '100px'
     console.log(input.current.name)
    
  }
  return(
    <div>
      <h1 ref={title}>useRef</h1>
      <input ref={input} name = 'username' />
      <button onClick={test}>test</button>
    </div>
  );
}
export default App2;