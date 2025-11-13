
import Addform from './components/Addform.jsx'
import Content1 from './components/Content1.jsx'
import Header from './components/Header.jsx'

import './App.css'
import { useState } from 'react'
import Theme from './components/Theme.jsx'


function App() {

    const [datwa,setData]=useState([
        {id:1,name:"ไร",gender:"ชาย",show:"public"},
        {id:2,name:"กิ",gender:"หญิง",show:"private"},
        {id:3,name:"รี",gender:"ชาย",show:"public"}
    ])

    const Userdelete = (id)=>{

      const result = datwa.filter(propInArray=>(propInArray.id!==id))
      console.log(result)
      setData(result)
    }
    const [theme,themeSet] = useState("black");


  return (
    <div style={{backgroundColor:theme,height:"100vh"}}>
      <>
        <Header datwa={datwa}/>
        <main>
          <Addform datwa={datwa} setData={setData}/>
          <Content1 datwa={datwa} setData={setData} Userdelete={Userdelete}/>
          <Theme theme={theme} themeSet={themeSet}/>
        </main>
      </>
    </div>
  )
}

export default App
