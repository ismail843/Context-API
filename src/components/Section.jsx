import React from 'react'
import Section2 from './Section2'
import Section1 from './Section1'

const Section = () => {
  return (
    <div className='section'>
      {/* <h1>Section</h1> */}
      <Section1/>
        <Section2/>
    </div>
  )
}

export default Section
