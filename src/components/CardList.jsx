import Card from "./Card";

export default function CardList({gifList}){
    return (<>
    {gifList ?  <div className="grid p-5 gap-6 md:grid-cols-3 lg:grid-cols-4">
        {gifList.map(item => <Card key={item.id} gifImg={item.images.original.webp} />)}
    </div>: null}
   
    </>)
}