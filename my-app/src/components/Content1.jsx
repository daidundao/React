import { useState } from "react";
import UserDisplay from "./UserDisplay";
import "./Content1.css"





function Content1({datwa,setData,Userdelete}){


    const [show, setShow] = useState(true)



    function add_data(){
    setData([...datwa,{id:datwa.length+1,name:"new"}])
    }

    return(
        <div className="container">
            <button onClick={()=>setShow(!show)}>ซ่อน</button>
            <ul>
                {show && datwa.map((item)=>(
                    <>
                        <UserDisplay key={item.id} item={item} Userdelete={Userdelete}/>
                    </>
                ))}
            </ul>



            {show && <button onClick={add_data} style={{backgroundColor:"blue"}}>Add</button>}

        </div>
        
            )
    
    
}

export default Content1;