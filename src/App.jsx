import { useEffect } from "react";
import { useState } from "react";
import CardList from "./components/CardList";


function shuffle(arr){
  if(!arr) return []
  const arrCopy = arr.slice(0)
  for(let i = arrCopy.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [arrCopy[i],arrCopy[j]] = [arrCopy[j],arrCopy[i]]
  }
  return arrCopy
}
export default function App() {
  const [initialGifs, setInitialGifs] = useState()
 
  useEffect(() => {
     const url = `https://api.giphy.com/v1/gifs/trending/?api_key=${"lDQZFKI0KhZGeEpdGA3FetC54jFFsdsE"}&limit=12`
    fetch(url, {
      method: "GET",
      "Content-Type": "application/json"
    }).then(res => res.json()).then(res => {
      setInitialGifs(res.data)
    })

  },[])
  return (
    <>
      <CardList gifList={shuffle(initialGifs)} />
    </>
  );
}
