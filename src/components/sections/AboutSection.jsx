'use client'

import React from 'react'
import Button from '../ui/Button'

const AboutSection = () => {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Why Schools Matter
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Education is the foundation of a thriving community. Our schools shape the minds 
              of future leaders, innovators, and citizens. When schools have the resources they 
              need, every child has the opportunity to reach their full potential.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Many schools face challenges with limited budgets, outdated equipment, and 
              insufficient supplies. Your support can make a real difference in providing 
              students with the tools and resources they need to succeed.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Together, we can ensure that every school has what it needs to provide 
              quality education for all students.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg">
                Learn More About Our Mission
              </Button>
              <Button variant="outline" size="lg">
                View Our Impact
              </Button>
            </div>
          </div>
          
          {/* Visual Element */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8 text-center">
              <div className="text-8xl mb-4">🎓</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Education for All
              </h3>
              <div className="grid grid-cols-2 gap-6 text-sm">
                <div className="text-center">
                  <div className="text-3xl mb-2">📚</div>
                  <p className="font-medium text-gray-900">Quality Resources</p>
                  <p className="text-gray-600">Books, supplies, and equipment</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-2">🎨</div>
                  <p className="font-medium text-gray-900">Creative Programs</p>
                  <p className="text-gray-600">Arts, music, and enrichment</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-2">🔬</div>
                  <p className="font-medium text-gray-900">STEM Education</p>
                  <p className="text-gray-600">Science and technology</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-2">🏃</div>
                  <p className="font-medium text-gray-900">Physical Activity</p>
                  <p className="text-gray-600">Sports and recreation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
