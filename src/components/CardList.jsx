import Card from "./Card";

export default function CardList({gifList, handleclick}){
    return (<>
    {gifList ?  <div className="grid p-5 gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {gifList.map(item => <Card key={item.id} gifId={item.id} handleClick={handleclick} gifImg={item.images.original.webp} />)}
    </div>: null}
   
    </>)
}