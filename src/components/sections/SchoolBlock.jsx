'use client'

import React from 'react'
import Button from '../ui/Button'
import { formatCurrency } from '../../lib/utils'

const SchoolBlock = ({ school }) => {
  const { 
    name, 
    location, 
    description, 
    imageUrl, 
    needs, 
    donationGoal, 
    currentDonations 
  } = school

  const progressPercentage = (currentDonations / donationGoal) * 100

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
      {/* School Image */}
      <div className="h-48 bg-gray-200 flex items-center justify-center">
        <div className="text-gray-500 text-center">
          <div className="text-4xl mb-2">🏫</div>
          <p className="text-sm">School Image</p>
          <p className="text-xs text-gray-400">Placeholder</p>
        </div>
      </div>
      
      {/* School Info */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{name}</h3>
        <p className="text-gray-600 text-sm mb-3">{location}</p>
        <p className="text-gray-700 mb-4">{description}</p>
        
        {/* Needs */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Current Needs:</h4>
          <div className="flex flex-wrap gap-2">
            {needs.map((need, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
              >
                {need}
              </span>
            ))}
          </div>
        </div>
        
        {/* Donation Progress */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Donation Goal: {formatCurrency(donationGoal)}</span>
            <span>{formatCurrency(currentDonations)} raised</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {progressPercentage.toFixed(1)}% of goal reached
          </p>
        </div>
        
        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button variant="primary" size="sm" className="flex-1">
            Donate Now
          </Button>
          <Button variant="outline" size="sm">
            Learn More
          </Button>
        </div>
      </div>
    </div>
  )
}

export default SchoolBlock
