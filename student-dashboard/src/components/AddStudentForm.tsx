import { useEffect, useState, type FormEvent } from 'react'
import { newStudentAvatar, useStudents, type Student } from '../contexts/StudentContext'

type Fields = { name: string; id: string; major: string; gpa: string; courses: string }
type FieldErrors = Partial<Record<keyof Fields, string>>
const emptyFields: Fields = { name: '', id: '', major: '', gpa: '', courses: '' }
const courseColors = ['violet', 'blue', 'mint', 'peach', 'pink']

export default function AddStudentForm() {
  const { students, addStudent } = useStudents()
  const [fields, setFields] = useState<Fields>(emptyFields)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [success, setSuccess] = useState(false)
  useEffect(() => {
    if (!success) return
    const timer = window.setTimeout(() => setSuccess(false), 3000)
    return () => window.clearTimeout(timer)
  }, [success])
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors: FieldErrors = {}
    if (!fields.name.trim()) nextErrors.name = 'Full name is required.'
    if (!fields.id.trim()) nextErrors.id = 'Student ID is required.'
    else if (!/^\d+$/.test(fields.id.trim())) nextErrors.id = 'Student ID must be numeric.'
    else if (students.some((student) => student.id === fields.id.trim())) nextErrors.id = 'This student ID is already registered.'
    if (!fields.major.trim()) nextErrors.major = 'Major is required.'
    const gpa = Number(fields.gpa)
    if (!fields.gpa.trim()) nextErrors.gpa = 'GPA is required.'
    else if (!Number.isFinite(gpa) || gpa < 0 || gpa > 4) nextErrors.gpa = 'GPA must be between 0 and 4.0.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    const student: Student = {
      name: fields.name.trim(), id: fields.id.trim(), major: fields.major.trim(), gpa: gpa.toFixed(2),
      avatar: newStudentAvatar, credits: 0,
      courses: fields.courses.split(',').map((course) => course.trim()).filter(Boolean).map((courseName, index) => ({ courseName, color: courseColors[index % courseColors.length] })),
    }
    addStudent(student)
    setFields(emptyFields)
    setSuccess(true)
  }
  function update(field: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }
  return <section className="add-student-section" aria-labelledby="add-student-heading">
    <div className="section-heading"><h2 id="add-student-heading">Add a student</h2><p>Register a student in the dashboard.</p></div>
    {success && <p className="success-message" role="status">Student added successfully.</p>}
    <form className="student-form" onSubmit={submit} noValidate>
      {([['name', 'Full Name', 'text'], ['id', 'Student ID', 'text'], ['major', 'Major', 'text'], ['gpa', 'GPA', 'number'], ['courses', 'Courses (comma-separated)', 'text']] as const).map(([field, label, type]) => <label className="form-field" key={field}>
        <span>{label}</span><input type={type} value={fields[field]} onChange={(event) => update(field, event.target.value)} aria-invalid={Boolean(errors[field])} aria-describedby={errors[field] ? `${field}-error` : undefined} {...(field === 'gpa' ? { min: 0, max: 4, step: '0.01' } : {})} />
        {errors[field] && <small className="field-error" id={`${field}-error`}>{errors[field]}</small>}
      </label>)}
      <button className="submit-button" type="submit">Add Student</button>
    </form>
  </section>
}
