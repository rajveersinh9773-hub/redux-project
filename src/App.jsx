import React, { useState } from 'react'
import { add, remove, edit } from './redux/action'
import { useSelector, useDispatch } from 'react-redux'

function App() {
  const [name, setname] = useState('')
  const [subject, setsubject] = useState('')
  const [editId, setEditId] = useState(null)
  const [search, setSearch] = useState('')
  const perPagesStudent = 5
  const [lastIndex, setLastIndex] = useState(perPagesStudent)
  const students = useSelector((state) => state.students)
  const dispatch = useDispatch()

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  )

  const totalPage = Math.ceil(filteredStudents.length / perPagesStudent)
  const firstIndex = lastIndex - perPagesStudent
  const paginatedStudents = filteredStudents.slice(firstIndex, lastIndex)

  const addstudent = () => {
    if (!name || !subject) return

    if (editId) {
      dispatch(
        edit({
          id: editId,
          name,
          subject,
        })
      )

      setEditId(null)
    } else {
      dispatch(
        add({
          id: Date.now(),
          name,
          subject,
        })
      )
    }

    setname('')
    setsubject('')
  }
  
  

  return (
    <section className='flex'>
      <div className='bg-blue-400/90 w-100 h-screen shadow-2xl text-center py-50'>
        <h1 className='text-white text-3xl font-bold mb-5'>
          {editId ? 'Edit Student' : 'Add Student'}
        </h1>

        <input
          type='text'
          value={name}
          className='w-70 rounded-2xl bg-zinc-100 outline-none p-3 text-lg m-2'
          placeholder='Student Name'
          onChange={(e) => setname(e.target.value)}
        />

        <select
          value={subject}
          className='w-70 rounded-2xl bg-zinc-100 outline-none p-3 text-lg m-2'
          onChange={(e) => setsubject(e.target.value)}
        >
          <option value=''>Select Subject</option>
          <option value='MERN Stack'>MERN Stack</option>
          <option value='AI/ML'>AI/ML</option>
          <option value='UI/UX'>UI/UX</option>
          <option value='Game Dev'>Game Dev</option>
        </select>

        <br />

        <button
          className='bg-blue-500/30 rounded-2xl text-lg px-8 py-2 m-2 text-white'
          onClick={addstudent}
        >
          {editId ? 'Update' : 'Submit'}
        </button>
      </div>

      <div className='bg-blue-400 w-full h-screen overflow-auto'>
        <section className='p-5'>
          <div className='mb-5'>
            <input
              type='text'
              value={search}
              placeholder='Search Student'
              className='bg-white p-3 rounded-xl shadow outline-none w-70'
              onChange={(e) => {
                setSearch(e.target.value)
                setLastIndex(perPagesStudent)
              }}
            />
          </div>

          <div className='grid grid-cols-3 gap-5'>
            {paginatedStudents.map((student) => (
              <div
                key={student.id}
                className='bg-white rounded-2xl p-5 shadow-lg'
              >
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-3'>
                    <div className='h-12 w-12 rounded-full bg-emerald-500/50 flex items-center justify-center text-white font-bold text-xl'>
                      {student.name?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <h2 className='font-bold text-xl'>
                        {student.name}
                      </h2>

                      <p className='text-zinc-500'>
                        {student.subject}
                      </p>
                    </div>
                  </div>

                  <div className='flex gap-2'>
                    <button
                      className='p-2 rounded-xl bg-blue-600/20 text-blue-700'
                      onClick={() => {
                        setname(student.name)
                        setsubject(student.subject)
                        setEditId(student.id)
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className='p-2 rounded-xl bg-red-600/20 text-red-700'
                      onClick={() => dispatch(remove(student.id))}
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className='mt-4 border-t pt-3'>
                  <p className='text-sm text-zinc-400'>
                    ID: {student.id}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filteredStudents.length === 0 && (
            <div className='text-center text-white text-xl mt-10'>
              No students found
            </div>
          )}

          {totalPage > 1 && (
            <div className='flex items-center justify-center gap-2 mt-10 flex-wrap'>
              {Array.from({ length: totalPage }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setLastIndex((index + 1) * perPagesStudent)}
                  className='px-3 py-1 rounded-md bg-white text-blue-700'
                >
                  {index + 1}
                </button>
              ))}
            </div>
          )}
        </section>
        
      </div>
    </section>
  )
}

export default App