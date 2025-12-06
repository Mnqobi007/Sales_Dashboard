import React from 'react'
import { useAuth } from '../../context/AuthContext'

const SignIn = () => {

  const { session } = useAuth();

  return (
    <div>SignIn</div>
  )
}

export default SignIn