"use client"
import React, { useState } from 'react'

const ShowFacultyDetails = () => {
  const [facultyData, setFacultyData] = useState(null);
  return (
    <div className='deatils-main-container'>
        <div>
          {
            facultyData ? (
              <div>
                {facultyData?.map((list)=>(
                  <ul>
                    <li>
                      {list.name}
                    </li>
                  </ul>
                ))}
              </div>
            ):(
              <div>
                <h2 className='text-red-500'>No faculty data is present...</h2>
              </div>
            )
          }
        </div>
    </div>
  )
}

export default ShowFacultyDetails