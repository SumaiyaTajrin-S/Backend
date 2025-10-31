const express = require('express')
const _ = express.Router()
const Registration = require('./allRoute/registration')
const Login = require('./allRoute/login')


_.use('/authentication',Registration)
_.use('/authentication',Login)


module.exports = _