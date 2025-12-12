import React from 'react'
import { UserConsumer } from './Context'

function ComponentB() {
  return (
    <div>
      <UserConsumer>
        {user=>{
            return<h1>{user}</h1>
        }}
      </UserConsumer>
    </div>
  )
}

export default ComponentB
