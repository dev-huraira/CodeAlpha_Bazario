import mongoose from 'mongoose'

const uri = 'mongodb://localhost:27017/bazario'

console.log('Trying to connect...')

mongoose.connect(uri)
    .then(() => {
        console.log('✅ Connected successfully!')
        process.exit(0)
    })
    .catch((err) => {
        console.log('❌ Failed:', err.message)
        process.exit(1)
    })