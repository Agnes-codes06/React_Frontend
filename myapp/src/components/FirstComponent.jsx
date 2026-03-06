import React from 'react'

const FirstComponent = () => {
  return (
    <div>
        
        <h1> My First React App</h1>

        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Itaque repellendus debitis error voluptates quo voluptas, distinctio animi nesciunt repellat sequi ea reprehenderit facilis ipsum eos ducimus assumenda, ut quae est!</p>

        <h1>React is fun</h1>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Asperiores dignissimos illum optio exercitationem enim expedita, voluptatem pariatur aspernatur quia earum excepturi consequuntur cupiditate dolore placeat eum dolores animi ad error.</p>


        {/* a list of hobbies */}

        <ol>

          <li>Dancing</li>
          <li>Swimming</li>
          <li>Skating</li>

        </ol>

        {/* table */}

        <table border="1" width="70%">

        <tr>
          <th>Name</th>
          <th>Age</th>
          <th>Marks</th>
        </tr>

        <tr>
          <td>Mary</td>
          <td>15</td>
          <td rowspan="2">300</td>

  
        </tr>

        <tr>
          <td>Jane</td>
          <td>20</td>
        </tr>
      




        </table>

        
        


        </div>
  )
}

export default FirstComponent