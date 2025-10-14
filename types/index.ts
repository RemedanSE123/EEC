// types/index.ts
export interface UserData {
  id: string
  email: string
  first_name: string
  last_name: string
  phone: string
  employee_id: string
  profile_image?: string
  role: string
  status: string
  department: { name: string } | null
  position: { title: string } | null
  work_location: { name: string } | null
