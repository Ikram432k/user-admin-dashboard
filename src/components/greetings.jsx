// import axios from "axios";
// import { useEffect, useState } from "react"

// function Greeting(){
//     const[greet,setGreet] = useState("");
//     const getGreet = async()=>{
//         const res = await axios.get('https://dummyjson.com/quotes/random');
//         setGreet(res.data.quote);
//         console.log(res.data.quote);
//     }
//     useEffect(()=>{
//         getGreet();
//     },[]);
      
//     return(
//         <div>
//             <h1>Quote of the Day</h1>
//             <p>{greet || "Loading..."}</p>
//         </div>        
//     )
// }
import { useEffect, useState } from "react";

export default function Greetings() {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/quotes/random")
      .then(res => res.json())
      .then(data => setQuote(data.quote))
      .catch(err => console.error("Error:", err));
  }, []);

  return (
    <div>
      <h1>Quote of the Day</h1>
      <p>{quote || "Loading..."}</p>
    </div>
  );
}

// export default Greeting;