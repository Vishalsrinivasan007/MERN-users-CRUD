const express=require('express')
const { getUser, createUser, updateUser, deleteUser } = require('../controllers/userControllers')

let routes=express.Router()

routes.get('/',getUser)
routes.post('/',createUser)
routes.put('/:id',updateUser)
routes.delete('/:id',deleteUser)

module.exports=routes;