const { initializeApp } = require('firebase-admin/app')
const { getAuth } = require('firebase-admin/auth')


// to only CHECK firebase tokens, the project id is enough
initializeApp({ projectId : process.env.FIREBASE_PROJECT_ID })

const firebaseAuth = getAuth()


module.exports = firebaseAuth