"use client"
import React from 'react'
import { signIn} from "next-auth/react"


export default function LoginButton() {
  return (
    <div>
<button onClick={() => signIn()}>
    Log In
</button>

    </div>
  )
}
