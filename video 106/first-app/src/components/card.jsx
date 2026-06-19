import React from "react"
import "./card.css"

const card = (props)=> {
    return (
        <div className="card">
             <h1>{props.title}</h1> {/*//props ke ander jo bhi title hoga vo isme dal dega  */}
            <p> this the paragraph of the card </p>
        </div>
        
  )
}

export default card
