import db from "../config/db.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const register = (req, res) => {
  const { username, email, password } = req.body

  const checkSql =
    "SELECT * FROM users WHERE email = ?"

  db.query(checkSql, [email], (err, result) => {
    if (result.length > 0) {
      return res.status(400).json({
        message: "Email already exists"
      })
    }

    const hashedPassword =
      bcrypt.hashSync(password, 10)

    const sql = `
      INSERT INTO users
      (username, email, password)
      VALUES (?, ?, ?)
    `

    db.query(
      sql,
      [username, email, hashedPassword],
      (err, result) => {
        if (err) {
          return res.status(500).json(err)
        }

        res.json({
          message: "Register success"
        })
      }
    )
  })
}

export const login = (req, res) => {
  const { email, password } = req.body

  const sql =
    "SELECT * FROM users WHERE email = ?"

  db.query(sql, [email], (err, result) => {
    if (err) {
      return res.status(500).json(err)
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "User not found"
      })
    }

    const user = result[0]

    const isMatch =
      bcrypt.compareSync(password, user.password)

    if (!isMatch) {
      return res.status(401).json({
        message: "Wrong password"
      })
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
        username: user.username
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d"
      }
    )

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        role: user.role
      }
    })
  })
}

export const getMe = (req, res) => {
  const sql =
    "SELECT id, username, email, role FROM users WHERE id = ?"

  db.query(
    sql,
    [req.user.id],
    (err, result) => {
      if (err) {
        return res
          .status(500)
          .json(err)
      }

      res.json(result[0])
    }
  )
}

export const updateProfile = (
  req,
  res
) => {
  const { username, email } =
    req.body

  const sql =
    "UPDATE users SET username = ?, email = ? WHERE id = ?"

  db.query(
    sql,
    [
      username,
      email,
      req.user.id
    ],
    (err, result) => {
      if (err) {
        return res
          .status(500)
          .json(err)
      }

      res.json({
        message: "Profile updated",
        user: {
          id: req.user.id,
          username,
          email,
          role: req.user.role
        }
      })
    }
  )
}
