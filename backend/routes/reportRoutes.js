import express from "express"

import {
  getReports,
  getReportById,
  createReport,
  updateReportStatus,
  deleteReport
} from "../controllers/reportController.js"

import {
  authMiddleware
} from "../middleware/authMiddleware.js"

import 
  roleMiddleware
 from "../middleware/roleMiddleware.js"

import upload from "../middleware/uploadMiddleware.js"

const router = express.Router()

router.get(
  "/",
  authMiddleware,
  roleMiddleware([
    "user",
    "admin",
    "super_admin"
  ]),
  getReports
)

router.get(
  "/:id",
  authMiddleware,
  roleMiddleware([
    "user",
    "admin",
    "super_admin"
  ]),
  getReportById
)

router.post(
  "/",
  authMiddleware,
  roleMiddleware([
    "user",
    "admin",
    "super_admin"
  ]),
  upload.single("image"),
  createReport
)

router.put(
  "/status/:id",
  authMiddleware,
  roleMiddleware([
    "admin",
    "super_admin"
  ]),
  updateReportStatus
)

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware([
    "admin",
    "super_admin"
  ]),
  deleteReport
)

export default router