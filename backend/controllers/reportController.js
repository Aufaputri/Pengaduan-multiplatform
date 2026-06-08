import db from "../config/db.js"

export const getReports = (req, res) => {
  const sql = `
    SELECT
      reports.*,
      users.username,
      categories.category_name
    FROM reports
    JOIN users
    ON reports.user_id = users.id
    LEFT JOIN categories
    ON reports.category_id = categories.id
    ORDER BY reports.created_at DESC
  `

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err)
    }

    res.json(result)
  })
}

export const getReportById = (req, res) => {
  const { id } = req.params

  const sql = `
    SELECT
      reports.*,
      users.username,
      categories.category_name
    FROM reports
    JOIN users
    ON reports.user_id = users.id
    LEFT JOIN categories
    ON reports.category_id = categories.id
    WHERE reports.id = ?
  `

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json(err)
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "Report not found"
      })
    }

    res.json(result[0])
  })
}

export const createReport = (req, res) => {

  console.log("BODY:", req.body);
  console.log("FILE:", req.file);
  
  const {
    title,
    description,
    category_id,
    latitude,
    longitude,
    priority
  } = req.body

  const image = req.file
    ? req.file.filename
    : null

  const user_id = req.user.id

  const sql = `
    INSERT INTO reports
    (
      title,
      description,
      category_id,
      user_id,
      image,
      latitude,
      longitude,
      priority
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `

  db.query(
    sql,
    [
      title,
      description,
      category_id,
      user_id,
      image,
      latitude,
      longitude,
      priority
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json(err)
      }

      res.json({
        message: "Report created",
        reportId: result.insertId,
        image
      })
    }
  )
}

export const updateReport = (req, res) => {
  const { id } = req.params

  const {
    title,
    description,
    category_id,
    latitude,
    longitude,
    priority
  } = req.body

  const image = req.file
    ? req.file.filename
    : null

  let sql = `
    UPDATE reports
    SET
      title = ?,
      description = ?,
      category_id = ?,
      latitude = ?,
      longitude = ?,
      priority = ?
  `

  let values = [
    title,
    description,
    category_id,
    latitude,
    longitude,
    priority
  ]

  if (image) {
    sql += `, image = ?`
    values.push(image)
  }

  sql += ` WHERE id = ?`

  values.push(id)

  db.query(sql, values, (err, result) => {
    if (err) {
      return res.status(500).json(err)
    }

    res.json({
      message: "Report updated"
    })
  })
}

export const updateReportStatus = (req, res) => {
  const { id } = req.params
  const { status } = req.body

  const allowedStatus = [
    "pending",
    "approved",
    "rejected",
    "in_progress",
    "completed"
  ]

  if (!allowedStatus.includes(status)) {
    return res.status(400).json({
      message: "Invalid status"
    })
  }

  const sql =
    "UPDATE reports SET status = ? WHERE id = ?"

  db.query(sql, [status, id], (err, result) => {
    if (err) {
      return res.status(500).json(err)
    }

    res.json({
      message: "Status updated"
    })
  })
}

export const deleteReport = (req, res) => {
  const { id } = req.params

  const sql =
    "DELETE FROM reports WHERE id = ?"

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json(err)
    }

    res.json({
      message: "Report deleted"
    })
  })
}