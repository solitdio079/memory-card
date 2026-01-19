import { useEffect } from "react";
import { useState } from "react";
import CardList from "./components/CardList";

function shuffle(arr) {
  if (!arr) return [];
  const arrCopy = arr.slice(0);
  for (let i = arrCopy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arrCopy[i], arrCopy[j]] = [arrCopy[j], arrCopy[i]];
  }
  return arrCopy;
}
export default function App() {
  const [initialGifs, setInitialGifs] = useState();
  const [uniqIds, setUniqIds] = useState([])
  const score = uniqIds.length
  const [bestScore,setBestScore] = useState(0)

  const handleCardClick = (e) => {
    const id = e.target.getAttribute("data-id")
   // console.log(e.target)
    if(!id) return
    if(uniqIds.includes(id)){
      setBestScore(bestScore>score ? bestScore : score)
      setUniqIds([])
    }else{
      setUniqIds([...uniqIds,id])
      setInitialGifs(shuffle(initialGifs))
    }
  }

  useEffect(() => {
    const url = `https://api.giphy.com/v1/gifs/trending/?api_key=${"lDQZFKI0KhZGeEpdGA3FetC54jFFsdsE"}&limit=12`;
    fetch(url, {
      method: "GET",
      "Content-Type": "application/json",
    })
      .then((res) => res.json())
      .then((res) => {
        setInitialGifs(shuffle(res.data));
      });
  }, []);

  return (
    <>
   {score===12 ?<div className="fixed top-0 bg-black left-0 w-full h-screen flex justify-center items-center gap-12">
      <h1  className="text-4xl lg:text-6xl font-bold text-green-500">You win!</h1>
      <button onClick={() => setUniqIds(0)} className="rounded-md bg-blue-500 p-3 text-white font-bold text-lg">Restart</button>
    </div>:null } 
      <div className="flex flex-col lg:flex-row p-5 justify-between">
        <div className="flex flex-col gap-6 lg:gap-12">
          <h1 className="text-4xl lg:text-6xl font-bold">Memory GIF</h1>
          <p>Get points by clicking on a GIF but don't click on any more than once!</p>
        </div>

        <div className="flex flex-col">
          <p className="font-bold">Score: {score} </p>
          <p className="font-bold">Best Score: {bestScore} </p>
        </div>
      </div>
      <CardList handleclick={handleCardClick} gifList={initialGifs} />
    </>
  );
}
