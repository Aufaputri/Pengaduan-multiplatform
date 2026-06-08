import db from "../config/db.js"
import bcrypt from "bcrypt";

export const createUser = (
  req,
  res
) => {
  const {
    username,
    email,
    password,
    role
  } = req.body

  const hashedPassword =
    bcrypt.hashSync(
      password,
      10
    )

  const sql =
    `INSERT INTO users
    (username,email,password,role)
    VALUES (?,?,?,?)`

  db.query(
    sql,
    [
      username,
      email,
      hashedPassword,
      role
    ],
    (err, result) => {
      if (err) {
        return res
          .status(500)
          .json(err)
      }

      res.json({
        message:
          "User created"
      })
    }
  )
}

export const getUsers = (
  req,
  res
) => {
  const sql =
    "SELECT id, username, email, role FROM users"

  db.query(sql, (err, result) => {
    if (err) {
      return res
        .status(500)
        .json(err)
    }

    res.json(result)
  })
}

export const getUserById = (
  req,
  res
) => {
  const { id } = req.params

  const sql =
    "SELECT id, username, email, role FROM users WHERE id = ?"

  db.query(
    sql,
    [id],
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

export const updateUser = (
  req,
  res
) => {
  const { id } = req.params

  const {
    username,
    email,
    role
  } = req.body

  if (
    req.user.id == id &&
    role !== "super_admin"
  ) {
    return res.status(400).json({
      message:
        "Tidak dapat mengubah role akun sendiri"
    })
  }

  const sql =
    `UPDATE users
     SET username = ?,
         email = ?,
         role = ?
     WHERE id = ?`

  db.query(
    sql,
    [
      username,
      email,
      role,
      id
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json(err)
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message:
            "User tidak ditemukan"
        })
      }

      res.json({
        message:
          "User updated"
      })
    }
  )
}

export const deleteUser = async (
  req,
  res
) => {
  try {

    if (
      req.user.id ==
      req.params.id
    ) {
      return res.status(400).json({
        message:
          "Tidak bisa menghapus akun sendiri"
      })
    }

    db.query(
      "DELETE FROM users WHERE id = ?",
      [req.params.id]
    )

    res.json({
      message:
        "User berhasil dihapus"
    })

  } catch (err) {
    console.log(err)
  }
}