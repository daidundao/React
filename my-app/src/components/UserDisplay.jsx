import { useReducer } from "react";

export default function UserDisplay({item,Userdelete}){



    return(
        <li key={item.id} style={{color:item.gender=="ชาย" ? "green":"pink",margin:"10px"}} >




        <div style={{display:"flex",justifyContent:"space-between",backgroundColor:"lightblue",borderRadius:"10px"}}>
            <p>{item.id}</p><p>{item.name}</p><p>{item.gender}</p>
            <button onClick={()=>Userdelete(item.id)}>ลบ</button>
        </div>


        </li>
    )
};