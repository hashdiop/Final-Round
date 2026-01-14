import express from 'express'
import dotenv from 'dotenv'
import ConnectDB  from './config/db.js'
import PaymentRoute from './routes/Payment.route.js'
import UserRoute from './routes/User.route.js'
import PropertyRoute from './routes/Property.route.js'
import TenantRoute from './routes/Tenant.route.js'


const app = express()
dotenv.config()
app.use(express.json())



// Routes
app.use('/api/users',UserRoute)
app.use('/api/properties',PropertyRoute)
app.use('/api/tenants',TenantRoute)
app.use('/api/payments',PaymentRoute)

// Server
const Port = process.env.PORT
app.listen(Port,()=>{
    ConnectDB()
    console.log(`server started on port http://localhost:${Port}`)}
)