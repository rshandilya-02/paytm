import React from 'react'

const UserAccount = ({user}) => {
  return (
      <div>
          {/* user is   {JSON.stringify(user)} */}
          <div className='flex justify-around'>
              <div>{user?.firstName}</div>
              <div>{user?.lastName}</div>
              <div>{user?.email}</div>
          </div>
    </div>
  )
}

export default UserAccount