import AboutSection from '../components/sections/AboutSection'
import DonationSection from '../components/sections/DonationSection'
import SchoolGallery from '../components/sections/SchoolGallery'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Paint Our Schools
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Supporting schools through donations and community involvement. 
            Every contribution helps provide students with the resources they need to succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold">
              Support a School
            </button>
            <button className="px-8 py-4 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-lg font-semibold">
              Learn More
            </button>
          </div>
        </div>
      </section>
      
      {/* About Section */}
      <AboutSection />
      
      {/* Schools Gallery */}
      <SchoolGallery />
      
      {/* Donation Section */}
      <DonationSection />
    </main>
  )
}
