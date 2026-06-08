import express from "express"
import cors from "cors"
import dotenv from "dotenv"

import authRoutes from "./routes/authRoutes.js"
import reportRoutes from "./routes/reportRoutes.js"
import commentRoutes from "./routes/commentRoutes.js"
import userRoutes from "./routes/userRoutes.js"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.use(
  "/uploads",
  express.static("uploads")
)

app.use("/api/auth", authRoutes)

app.use(
  "/api/reports",
  reportRoutes
)

app.use(
  "/api/users",
  userRoutes
)

app.use(
  "/api/comments",
  commentRoutes
)

app.listen(process.env.PORT, () => {
  console.log(
    `Server running on port ${process.env.PORT}`
  )
})