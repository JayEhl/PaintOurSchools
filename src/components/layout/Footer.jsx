import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Paint Our Schools</h3>
            <p className="text-gray-300 text-sm">
              Supporting schools through donations and community involvement.
            </p>
          </div>
          
          <div>
            <h4 className="text-md font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#about" className="hover:text-white">About</a></li>
              <li><a href="#schools" className="hover:text-white">Schools</a></li>
              <li><a href="#donate" className="hover:text-white">Donate</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-md font-semibold mb-4">Contact</h4>
            <p className="text-gray-300 text-sm">
              Get in touch with us to learn more about our mission.
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            © {new Date().getFullYear()} Paint Our Schools. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
