import React, { useState } from 'react'

const ThirdComponent = () => {

    // initialize our usestate hook

    const [number,setNumber]=useState(10)
    const [marks,setMarks]=useState(30)
    const [county,setCounty]=useState("Kiambu")
    const [nationality,setNationality]=useState("Kenyan")
  return (
    <div>
        <h1>Welcome to third component</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur voluptatem quas pariatur animi atque quibusdam in aspernatur, quo dolorum ducimus, fugiat nostrum officiis at minima magnam eos quisquam et velit?</p>

        <h2>Current number:{number}</h2>

        {/* update the current number to 100 */}

        <button onClick={()=>setNumber(number +1)}>Update number</button>

         {/* <button onClick={()=>setNumber(100)}>Update number</button> */}

         <br /><br />

        <h2>current marks:{marks}</h2>

        <button onClick={()=>setMarks(90)}>Update marks</button>

        <br /><br />

        <h2>current county:{county}</h2>

        <button onClick={()=>setCounty("Nakuru")}>update county</button>

        <br /><br />

        <h2>current nationality:{nationality}</h2>

        <button onClick={()=>setNationality("Mexican")}>update nationality</button>

        <br /><br />








    </div>
  )
}

export default ThirdComponent