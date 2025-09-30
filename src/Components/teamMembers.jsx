import React from 'react'
import { useState } from 'react'

const teamMembers = () => {

      const [members, setMembers] = useState([
    { name: 'Shiva', role: 'Frontend Intern', available: true },
    { name: 'Shankar', role: 'Backend Intern', available: false },
    { name: 'Naveen', role: 'Team Lead', available: false }
  ])

  const availableCount = members.filter(m => m.available).length
  const totalCount = members.length

    const toggleAvailability = (index) => {
    const newMembers = [...members]
    newMembers[index].available = !newMembers[index].available
    setMembers(newMembers)
  }


  return (
    <div className='container'>
        <h1>Team Members</h1>
        <p> ✅ Availability: <b>{availableCount} / {totalCount}</b></p>

        {members.map((member, index) => (
          <div className="cards" key={index}>
            <h2>{member.name}</h2>
            <p><b>Role:</b> {member.role}</p>
            <p><b>Status:</b> {member.available ? ' ✅ Available' : ' ❌ Not Available'}</p>
            <button onClick={() => toggleAvailability(index)}>
              Toggle Availability
            </button>
          </div>
        ))}
      
    </div>
  )
}

export default teamMembers