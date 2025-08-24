import React from 'react'
import Button from '../ui/Button'

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900">
              Paint Our Schools
            </h1>
          </div>
          
          <nav className="flex items-center space-x-4">
            <a 
              href="#about" 
              className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
            >
              About
            </a>
            <a 
              href="#schools" 
              className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
            >
              Schools
            </a>
            <Button variant="primary" size="sm">
              Donate Now
            </Button>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
