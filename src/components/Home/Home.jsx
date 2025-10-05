import React from 'react'
import imgHome from '../images/land.jpeg'
import imgback1 from '../images/back-1.jpeg'
import imgback2 from '../images/back-2.jpeg'
export default function Home() {
  return (<>
      


   <div className="imgHome">
    <img className='img1' src={imgback1} alt="" />
    <img className='img2' src={imgHome} alt="" />
    <img className='img3' src={imgback2} alt="" />   
    <img className='img4' src={imgback1} alt="" />

    <div className="contentHome">
        <h1>Future Technologies</h1>
        <p>The future is fast approaching, and a new era of digital innovation and disruption is here.</p>
    </div>

    </div> 




    </>
  )
}
