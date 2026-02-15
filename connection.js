

const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://shahsadpp2004:shahsadpp@cluster123.l0rxox3.mongodb.net/?appName=cluster123")
  .then(() => console.log('Connected!'))
  .catch((err)=>{
  console.log(err)
  })