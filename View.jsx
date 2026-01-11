import {
  Table,
  TableCell,
  TableContainer,
  TableRow,
  TableHead,
  TableBody,
  Paper,
  Button,
  TextField,
} from '@mui/material'
import axios from 'axios'
import React, { useState, useEffect } from 'react'

const View = () => {
  const [student, setStudent] = useState([])
  const [editId, setEditId] = useState(null) // Student being edited
  const [editData, setEditData] = useState({ Name: '', Age: '', Department: '', Mark: '' }) // Temp edit values

  // Fetch student data from backend
  const fetchStudents = () => {
    axios
      .get('http://localhost:3010/view')
      .then((res) => {
        const filtered = res.data.filter(
          (s) => s.Name && s.Age && s.Department && s.Mark
        )
        setStudent(filtered.reverse()) // newest at top
      })
      .catch((err) => console.error(err))
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  // Delete student
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      axios
        .delete(`http://localhost:3010/remove/${id}`)
        .then(() => fetchStudents())
        .catch((err) => console.error(err))
    }
  }

  // Start editing
  const handleEdit = (val) => {
    setEditId(val._id)
    setEditData({
      Name: val.Name,
      Age: val.Age,
      Department: val.Department,
      Mark: val.Mark,
    })
  }

  // Cancel editing
  const handleCancel = () => {
    setEditId(null)
    setEditData({ Name: '', Age: '', Department: '', Mark: '' })
  }

  // Save edited student
  const handleSave = (id) => {
    axios
      .put(`http://localhost:3010/edit/${id}`, {
        Name: editData.Name,
        Age: Number(editData.Age),
        Department: editData.Department,
        Mark: Number(editData.Mark),
      })
      .then(() => {
        fetchStudents()
        handleCancel()
      })
      .catch((err) => console.error(err))
  }

  return (
    <TableContainer
      component={Paper}
      elevation={4}
      sx={{ maxWidth: 700, margin: '40px auto', borderRadius: 2 }}
    >
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: '#1976d2' }}>
            <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>NAME</TableCell>
            <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>AGE</TableCell>
            <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>DEPARTMENT</TableCell>
            <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>MARK</TableCell>
            <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>ACTIONS</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {student.map((val) => (
            <TableRow
              key={val._id}
              sx={{ '&:nth-of-type(odd)': { backgroundColor: '#f5f5f5' } }}
            >
              {editId === val._id ? (
                <>
                  <TableCell>
                    <TextField
                      value={editData.Name}
                      onChange={(e) => setEditData({ ...editData, Name: e.target.value })}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      type="number"
                      value={editData.Age}
                      onChange={(e) => setEditData({ ...editData, Age: e.target.value })}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      value={editData.Department}
                      onChange={(e) => setEditData({ ...editData, Department: e.target.value })}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      type="number"
                      value={editData.Mark}
                      onChange={(e) => setEditData({ ...editData, Mark: e.target.value })}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      color="success"
                      size="small"
                      onClick={() => handleSave(val._id)}
                      sx={{ mr: 1 }}
                    >
                      Save
                    </Button>
                    <Button
                      variant="outlined"
                      color="inherit"
                      size="small"
                      onClick={handleCancel}
                    >
                      Cancel
                    </Button>
                  </TableCell>
                </>
              ) : (
                <>
                  <TableCell>{val.Name}</TableCell>
                  <TableCell>{val.Age}</TableCell>
                  <TableCell>{val.Department}</TableCell>
                  <TableCell>{val.Mark}</TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                      onClick={() => handleDelete(val._id)}
                      sx={{ mr: 1 }}
                    >
                      Delete
                    </Button>
                    <Button
                      variant="contained"
                      color="primary"
                      size="small"
                      onClick={() => handleEdit(val)}
                    >
                      Update
                    </Button>
                  </TableCell>
                </>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default View
