'use client'

import React from 'react'
import { useSchools } from '../../hooks/useSchools'
import SchoolBlock from './SchoolBlock'
import LoadingSpinner from '../ui/LoadingSpinner'

const SchoolGallery = () => {
  const { schools, loading, error } = useSchools()

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-center">
          <LoadingSpinner size="lg" className="mb-4" />
          <p className="text-gray-600">Loading schools...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500 text-6xl mb-4">⚠️</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Schools</h3>
        <p className="text-gray-600 mb-4">{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Try Again
        </button>
      </div>
    )
  }

  if (!schools || schools.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">🏫</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No Schools Found</h3>
        <p className="text-gray-600">We're working on adding more schools to our platform.</p>
      </div>
    )
  }

  return (
    <section id="schools" className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Schools in Need
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover schools in your community that could benefit from your support. 
            Every donation makes a difference in a child's education.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {schools.map((school) => (
            <SchoolBlock key={school.id} school={school} />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Know a school that needs support? Let us know!
          </p>
          <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            Suggest a School
          </button>
        </div>
      </div>
    </section>
  )
}

export default SchoolGallery
