import db from "../config/db.js"

export const getComments = (req, res) => {
  const { reportId } = req.params

  const sql = `
    SELECT
      comments.*,
      users.username
    FROM comments
    JOIN users
    ON comments.user_id = users.id
    WHERE comments.report_id = ?
    ORDER BY comments.created_at DESC
  `

  db.query(sql, [reportId], (err, result) => {
    if (err) {
      return res.status(500).json(err)
    }

    res.json(result)
  })
}

export const createComment = (req, res) => {
  const { report_id, comment } = req.body

  const user_id = req.user.id

  const sql = `
    INSERT INTO comments
    (user_id, report_id, comment)
    VALUES (?, ?, ?)
  `

  db.query(
    sql,
    [user_id, report_id, comment],
    (err, result) => {
      if (err) {
        return res.status(500).json(err)
      }

      res.json({
        message: "Comment added"
      })
    }
  )
}

export const updateComment = (
  req,
  res
) => {
  const { id } = req.params

  const { comment } = req.body

  const sql =
    "UPDATE comments SET comment = ? WHERE id = ?"

  db.query(
    sql,
    [comment, id],
    (err, result) => {
      if (err) {
        return res
          .status(500)
          .json(err)
      }

      res.json({
        message:
          "Comment updated"
      })
    }
  )
}

export const deleteComment = (req, res) => {
  const { id } = req.params

  const sql =
    "DELETE FROM comments WHERE id = ?"

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json(err)
    }

    res.json({
      message: "Comment deleted"
    })
  })
}