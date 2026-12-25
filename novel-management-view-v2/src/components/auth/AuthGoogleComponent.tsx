'use client'

import type { FC } from 'react'
import { Button } from '@heroui/react'
import { GoogleOAuthProvider, useGoogleLogin } from '@react-oauth/google'

import { env } from '@/env'

type Props = {
  onAuthGoogle: (authCode: string) => Promise<void>
  buttonName: string
  disabledFlag?: boolean
}

const GoogleLoginComponent: FC<Props> = ({
  onAuthGoogle,
  buttonName,
  disabledFlag,
}) => {
  const login = useGoogleLogin({
    onSuccess: async (codeResponse) => {
      onAuthGoogle(codeResponse.code)
    },
    flow: 'auth-code',
    scope: 'email profile openid',
  })

  return (
    <Button isDisabled={disabledFlag} onPress={login}>
      {buttonName}
    </Button>
  )
}

export const AuthGoogleComponent: FC<Props> = ({
  onAuthGoogle,
  buttonName,
  disabledFlag,
}) => {
  return (
    <GoogleOAuthProvider clientId={env.VITE_GOOGLE_CLIENT_ID}>
      <GoogleLoginComponent
        onAuthGoogle={onAuthGoogle}
        disabledFlag={disabledFlag}
        buttonName={buttonName}
      />
    </GoogleOAuthProvider>
  )
}
