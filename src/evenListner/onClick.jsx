import React, { useState } from 'react';

function OnClick(){
  const [showImage, setShowImage] = useState(false);

  function calledFunction(){
    setShowImage(true);
  }

  return(
        <div>
            <h1>Inside TODO Function</h1>
            <div style={{marginTop: 12}}>
              <button onClick={calledFunction}>Show Dog</button>
            </div>
            {showImage && (
              <img
                src="https://images.unsplash.com/photo-1763718170991-baa67106743b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw5fHx8ZW58MHx8fHx8"
                alt="Cute Dog"
              />
            )}
        </div>
  )
  
}

export default OnClick;