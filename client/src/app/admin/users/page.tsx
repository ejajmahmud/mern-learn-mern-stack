"use client";
import React, { useEffect, useState } from 'react'
import AdminContainer from '~/components/AdminContainer'
import { apis } from '~/constants/apis'
import api from '~/network/api'

const Users = () => {
  const [users, setUsers] = useState([])
  const getAllUsers = async () => {
    try {
      const response = await api.get(apis.allUsers)
      if (response.status === 200) {
        setUsers(response?.data)
        console.log("🚀 ~ getAllUsers ~ response:", response)
      }
    } catch (error) {
      console.log("🚀 ~ getAllUsers ~ error:", error)
    }
  }

  useEffect(() => {
    getAllUsers()
  },[])

  return (
    <AdminContainer>Users</AdminContainer>
  )
}

export default Users