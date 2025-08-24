'use client'

import React from 'react'
import Button from '../ui/Button'

const DonationSection = () => {
  return (
    <section id="donate" className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Make a Difference Today
        </h2>
        <p className="text-xl mb-8 max-w-3xl mx-auto">
          Your donation directly supports schools in need. Every contribution, no matter the size, 
          helps provide students with the resources they need to succeed.
        </p>
        
        {/* Donation Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="text-lg font-semibold mb-2">Art Supplies</h3>
            <p className="text-blue-100 text-sm">Support creative expression in schools</p>
            <p className="text-2xl font-bold mt-3">$25</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-lg font-semibold mb-2">Library Books</h3>
            <p className="text-blue-100 text-sm">Help build classroom libraries</p>
            <p className="text-2xl font-bold mt-3">$50</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <div className="text-4xl mb-4">🔬</div>
            <h3 className="text-lg font-semibold mb-2">Science Equipment</h3>
            <p className="text-blue-100 text-sm">Support STEM education programs</p>
            <p className="text-2xl font-bold mt-3">$100</p>
          </div>
        </div>
        
        {/* Donation Button */}
        <div className="mb-12">
          <Button 
            variant="success" 
            size="lg" 
            className="text-lg px-8 py-4 bg-green-500 hover:bg-green-600"
          >
            Donate Now
          </Button>
        </div>
        
        {/* Bank Details */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20 max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold mb-4">Bank Transfer Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div>
              <p className="text-blue-100 text-sm mb-1">Bank Name</p>
              <p className="font-mono text-white">Community First Bank</p>
            </div>
            <div>
              <p className="text-blue-100 text-sm mb-1">Account Number</p>
              <p className="font-mono text-white">1234-5678-9012</p>
            </div>
            <div>
              <p className="text-blue-100 text-sm mb-1">Routing Number</p>
              <p className="font-mono text-white">987-654-321</p>
            </div>
            <div>
              <p className="text-blue-100 text-sm mb-1">Account Name</p>
              <p className="font-mono text-white">Paint Our Schools Fund</p>
            </div>
          </div>
          <p className="text-blue-100 text-sm mt-4 text-center">
            Please include your name as a reference when making transfers
          </p>
        </div>
        
        {/* Additional Info */}
        <div className="mt-8 text-blue-100">
          <p className="text-sm">
            All donations are tax-deductible. You will receive a receipt for your records.
          </p>
        </div>
      </div>
    </section>
  )
}

export default DonationSection
