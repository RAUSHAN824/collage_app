import axios from 'axios';
const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// simple wrapper
export default {
  login: (payload)=> API.post('/auth/login', payload),
  classes: {
    list: ()=> API.get('/classes'),
    add: (c)=> API.post('/classes', c)
  },
  schedule: {
    generate: (p)=> API.post('/schedule/generate', p)
  },
  attendance: {
    mark: (p)=> API.post('/attendance/mark', p),
    classDate: (class_id, date)=> API.get(`/attendance/class/${class_id}/${date}`),
    student: (usn)=> API.get(`/attendance/student/${usn}`)
  },
  students: {
    list: ()=> API.get('/students'),
    get: (usn)=> API.get('/students/'+usn)
  },
  faculty: {
    list: ()=> API.get('/faculty')
  }
};
