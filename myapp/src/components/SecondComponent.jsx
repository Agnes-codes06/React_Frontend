import React from 'react'

const SecondComponent = () => {

    // local varibles

    let message="i love programming"
    const age=30
    let weight=60
    let height=1.76


  return (
    <div>

        <h1>Welcome to react</h1>

        <h2>My first react app</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis itaque incidunt eius, assumenda tempora mollitia sit ut sunt beatae voluptates quis provident reprehenderit minus quae, laboriosam, ab excepturi. Assumenda, saepe. </p>

        <h2>React is fun</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Neque quidem consequuntur consectetur et! Modi, repellat quae quaerat ut nihil dolorum ea deleniti totam. Et veritatis voluptate obcaecati odio inventore laborum!</p>

        <h2>Welcome to second component</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro inventore ullam est, nostrum expedita harum repellat esse itaque? Veritatis doloremque eos labore illum velit possimus beatae laborum blanditiis odio fugit.</p>

        {/* Binding variables */}

        <h3>My name is Agnes ,{message} and i am {age} years old.I am {weight}kg and my height is{height}</h3>



    </div>
  )
}

export default SecondComponent