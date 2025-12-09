import React from 'react'
import "./problem.css"

const Problems = () => {
  return (
    <div className='problems'>
      <div className="problems-header">
        <h1 className="">Problems We're Looking To Solve</h1>
        <h2 className="prob-h2">Addressing the critical challenges in modern healthcare delivery</h2>
      </div>

      <div className="row  problem-cards">
        <div className="
         col-12 col-lg-3 problem-card">
          <div className="">
            <img src="/problm1.png" alt="" className="" />
          </div>
          <div className="">
            <h3 className="">Fragmented systems waste precious time</h3>
            <p className="">Care remains disjointed, making it difficult for patients to navigate their healthcare journeys.</p>
          </div>
        </div>
        <div className="
         col-12 col-lg-3 problem-card">
          <div className="">
            <img src="/problm2.png" alt="" className="" />
          </div>
          <div className="">
            <h3 className="">Hidden costs force families into debt</h3>
            <p className="">
              Patients often encounter hidden costs and financing challenges that delay treatment.
            </p>
          </div>
        </div>
        <div className="
         col-12 col-lg-3 problem-card">
          <div className="">
            <img src="/problm3.png" alt="" className="" />
          </div>
          <div className="">
            <h3 className="">No referral network means delayed treatments</h3>
            <p className="">Hospitals frequently fail to work together, impacting patient care.</p>
          </div>
        </div>
        <div className=" col-12 col-lg-3 problem-card">
          <div className="">
            <img src="/problm4.png" alt="" className="" />
          </div>
          <div className="">
            <h3 className="">Financial barriers make care unaffordable</h3>
            <p className="">Rural patients often struggle to find nearby quality care.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Problems