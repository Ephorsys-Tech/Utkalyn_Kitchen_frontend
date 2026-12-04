import { useEffect, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'

import { fetchAdminProfile } from '../redux/features/auth/authThunk'
import { fetchCustomerProfile } from '../redux/features/customerAuth/customerAuthThunk'

const AuthBootstrap = ({ children }) => {
  const dispatch = useDispatch()
  const started = useRef(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    if (started.current) return

    started.current = true

    const verifySessions = async () => {
      try {
        await Promise.allSettled([
          dispatch(fetchAdminProfile()),
          dispatch(fetchCustomerProfile())
        ])
      } finally {
        setChecking(false)
      }
    }

    verifySessions()
  }, [dispatch])

  if (checking) {
    return null
  }

  return children
}

export default AuthBootstrap
