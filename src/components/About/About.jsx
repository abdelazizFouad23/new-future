import React from 'react'
import aboutimg1 from '../images/hand.jpeg'
import aboutimg2 from '../images/4dbc68210212bcaf8fe317697cbc6740.jpeg'
export default function About() {
  return (<>
      


    <div className="about">

    <div className="aboutcontent">
    <h5>ROBOTIC PROCESS AUTOMATION</h5>
    <h3>Can robots replace HR?</h3>
    <h4>Automation and artificial intelligence are hot topics these days This transformation has broad impacts</h4>
    <p>The future is fast approaching, and a new era of digital innovation and disruption is here. Or, more accurately, according to Josh Bersin, “The future of work is already here.” So yes, the robots are coming. These robots aren’t physical machines; they’re software “bots” installed on desktop computers or in the cloud that can be configured to automate increasingly complex tasks, such as moving, manipulating, and validating data.</p>
    <button className='btn btn-danger'>Read More.</button>
    </div>

    <div className="aboutimgs">

    <img src={aboutimg1} alt="" />
    <img src={aboutimg2} alt="" />

    </div>


    </div>









    </>
  )
}
