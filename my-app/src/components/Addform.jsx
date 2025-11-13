import { useState } from "react"

export default function Addorm(props){
    const {datwa,setData} = props
    const [name,setName] = useState("")
    const [gender,setGender] = useState("")

    const Adduser =  (e)=>{
        e.preventDefault()
        const result = [...datwa,{id:datwa.length+1, name:name, gender:gender, show:"public"}]
        console.log(result)
        setData(result)
    }
   

    return(

        <section>
            <form style={{display:"flex",gap:"50px"}} onSubmit={Adduser}>
                <label>ชื่อประชากร</label>
                <input type="text"style={{height:"100%"}} value={name} onChange={(e)=>{setName(e.target.value)}}/>
                <select style={{height:"100%"}} value={gender} onChange={(e)=>(setGender(e.target.value))}>
                    <option>ชาย</option>
                    <option>หญิง</option>
                </select>
                <button id="submit" disabled={name.trim()===""}>submit</button>

            </form>
        </section>
        




    )

}