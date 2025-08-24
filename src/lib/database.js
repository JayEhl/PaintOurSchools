import { supabase } from './supabase'

// Fetch all schools from the database
export async function fetchSchools() {
  try {
    const { data, error } = await supabase
      .from('schools')
      .select('*')
      .order('name')
    
    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching schools:', error)
    return []
  }
}

// Add a new school to the database
export async function addSchool(schoolData) {
  try {
    const { data, error } = await supabase
      .from('schools')
      .insert([schoolData])
      .select()
    
    if (error) throw error
    return data?.[0] || null
  } catch (error) {
    console.error('Error adding school:', error)
    return null
  }
}

// Update an existing school
export async function updateSchool(id, updates) {
  try {
    const { data, error } = await supabase
      .from('schools')
      .update(updates)
      .eq('id', id)
      .select()
    
    if (error) throw error
    return data?.[0] || null
  } catch (error) {
    console.error('Error updating school:', error)
    return null
  }
}

// Delete a school
export async function deleteSchool(id) {
  try {
    const { error } = await supabase
      .from('schools')
      .delete()
      .eq('id', id)
    
    if (error) throw error
    return true
  } catch (error) {
    console.error('Error deleting school:', error)
    return false
  }
}
