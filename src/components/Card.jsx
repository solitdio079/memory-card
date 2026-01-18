export default function Card({gifImg}){
    return(<>
    <div className="rounded-md border p-3">
        <img src={gifImg} className="w-full rounded-md" alt=""/>
    </div>
    </>)
}