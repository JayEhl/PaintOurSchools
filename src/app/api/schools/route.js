// Mock data for the API route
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

export async function GET() {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    return Response.json({
      success: true,
      data: mockSchools,
      message: 'Schools fetched successfully'
    })
  } catch (error) {
    return Response.json({
      success: false,
      error: 'Failed to fetch schools',
      message: error.message
    }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.name || !body.location) {
      return Response.json({
        success: false,
        error: 'Missing required fields',
        message: 'Name and location are required'
      }, { status: 400 })
    }
    
    // Create new school with mock ID
    const newSchool = {
      id: Date.now(),
      name: body.name,
      location: body.location,
      description: body.description || '',
      imageUrl: body.imageUrl || '/images/default-school.jpg',
      needs: body.needs || [],
      donationGoal: body.donationGoal || 0,
      currentDonations: 0
    }
    
    // In the future, this will save to the database
    // await addSchool(newSchool)
    
    return Response.json({
      success: true,
      data: newSchool,
      message: 'School added successfully'
    }, { status: 201 })
  } catch (error) {
    return Response.json({
      success: false,
      error: 'Failed to add school',
      message: error.message
    }, { status: 500 })
  }
}
