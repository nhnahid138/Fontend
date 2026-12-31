import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { SortOrder } from '../components/SortControls'
import oliviaAvatar from '../Images/student-olivia.svg'
import phoenixAvatar from '../Images/student-phoenix.svg'
import lanaAvatar from '../Images/student-lana.svg'
import demiAvatar from '../Images/student-demi.svg'

export interface Student { name: string; id: string; avatar: string; gpa: string; major: string; credits: number; courses: { courseName: string; color: string }[] }
export const newStudentAvatar = demiAvatar
export const initialStudents: Student[] = [
  { name: 'Mr. Maow', id: '2024001', avatar: oliviaAvatar, gpa: '3.92', major: 'Computer Science', credits: 108, courses: [{ courseName: 'Data Structures', color: 'violet' }, { courseName: 'UI Design', color: 'blue' }] },
  { name: 'Mr. Tom', id: '2024018', avatar: phoenixAvatar, gpa: '3.78', major: 'Product Design', credits: 76, courses: [{ courseName: 'Typography', color: 'pink' }, { courseName: 'UX Research', color: 'mint' }] },
  { name: 'Najmul Huda Nahid', id: '2024032', avatar: lanaAvatar, gpa: '3.86', major: 'Business Analytics', credits: 96, courses: [{ courseName: 'Data Analysis', color: 'blue' }, { courseName: 'Statistics', color: 'violet' }] },
  { name: 'Sanjida Tabassum', id: '2024056', avatar: demiAvatar, gpa: '3.67', major: 'Psychology', credits: 48, courses: [{ courseName: 'Cognitive Psychology', color: 'peach' }, { courseName: 'Research Methods', color: 'pink' }] },
]
interface StudentContextValue { students: Student[]; query: string; setQuery: (value: string) => void; sortOrder: SortOrder; setSortOrder: (value: SortOrder) => void; favoriteIds: string[]; toggleFavorite: (id: string) => void; addStudent: (student: Student) => void; removeStudent: (id: string) => void }
const StudentContext = createContext<StudentContextValue | null>(null)
export function StudentProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>(() => {
    try { const stored = localStorage.getItem('student-dashboard-students'); return stored ? JSON.parse(stored) as Student[] : initialStudents } catch { return initialStudents }
  })
  const [query, setQuery] = useState('')
  const [sortOrder, setSortOrder] = useState<SortOrder>('default')
  const [favoriteIds, setFavoriteIds] = useState<string[]>([])
  useEffect(() => { localStorage.setItem('student-dashboard-students', JSON.stringify(students)) }, [students])
  const value = useMemo(() => ({ students, query, setQuery, sortOrder, setSortOrder, favoriteIds,
    toggleFavorite: (id: string) => setFavoriteIds((ids) => ids.includes(id) ? ids.filter((favoriteId) => favoriteId !== id) : [...ids, id]),
    addStudent: (student: Student) => setStudents((current) => [...current, student]),
    removeStudent: (id: string) => { setStudents((current) => current.filter((student) => student.id !== id)); setFavoriteIds((ids) => ids.filter((favoriteId) => favoriteId !== id)) },
  }), [students, query, sortOrder, favoriteIds])
  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
}
export function useStudents() {
  const context = useContext(StudentContext)
  if (!context) throw new Error('useStudents must be used inside StudentProvider')
  return context
}
