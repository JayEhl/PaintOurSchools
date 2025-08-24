'use client'

import { useState, useEffect } from 'react'

// Mock data for initial development
const mockSchools = [
  {
    id: 1,
    name: 'Lincoln Elementary School',
    location: 'Downtown District',
    description: 'A vibrant elementary school serving the downtown community.',
    imageUrl: '/images/school1.jpg',
    needs: ['Paint supplies', 'Art materials', 'Library books'],
    donationGoal: 5000,
    currentDonations: 2500
  },
  {
    id: 2,
    name: 'Riverside Middle School',
    location: 'Riverside District',
    description: 'Supporting middle school students in their educational journey.',
    imageUrl: '/images/school2.jpg',
    needs: ['Science equipment', 'Sports equipment', 'Technology upgrades'],
    donationGoal: 8000,
    currentDonations: 4000
  },
  {
    id: 3,
    name: 'Sunset High School',
    location: 'Sunset District',
    description: 'Preparing high school students for college and career success.',
    imageUrl: '/images/school3.jpg',
    needs: ['Computer lab upgrades', 'Music instruments', 'Career counseling resources'],
    donationGoal: 12000,
    currentDonations: 7500
  }
]

export function useSchools() {
  const [schools, setSchools] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Simulate API call delay
    const fetchData = async () => {
      try {
        setLoading(true)
        // In the future, this will call the actual API
        // const data = await fetchSchools()
        
        // For now, use mock data
        await new Promise(resolve => setTimeout(resolve, 1000))
        setSchools(mockSchools)
        setError(null)
      } catch (err) {
        setError('Failed to fetch schools')
        console.error('Error fetching schools:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const addSchool = (newSchool) => {
    const schoolWithId = {
      ...newSchool,
      id: Date.now(), // Simple ID generation for mock data
      currentDonations: 0
    }
    setSchools(prev => [...prev, schoolWithId])
    return schoolWithId
  }

  const updateSchool = (id, updates) => {
    setSchools(prev => 
      prev.map(school => 
        school.id === id ? { ...school, ...updates } : school
      )
    )
  }

  const deleteSchool = (id) => {
    setSchools(prev => prev.filter(school => school.id !== id))
  }

  return {
    schools,
    loading,
    error,
    addSchool,
    updateSchool,
    deleteSchool
  }
}
