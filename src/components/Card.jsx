export default function Card({gifImg,gifId, handleClick}){
    return(<>
    <div className="rounded-md border p-3" data-id={gifId} onMouseUp={handleClick} >
        <img src={gifImg}  data-id={gifId} className="w-full rounded-md" alt=""/>
    </div>
    </>)
}