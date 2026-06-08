import express from "express"

import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
} from "../controllers/userController.js"

import {
  authMiddleware
} from "../middleware/authMiddleware.js"

import roleMiddleware from "../middleware/roleMiddleware.js"

const router = express.Router()

router.post(
  "/",
  authMiddleware,
  roleMiddleware([
    "super_admin"
  ]),
  createUser
)

router.get(
  "/",
  authMiddleware,
  roleMiddleware([
    "super_admin"
  ]),
  getUsers
)

router.get(
  "/:id",
  authMiddleware,
  roleMiddleware([
    "super_admin"
  ]),
  getUserById
)

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware([
    "super_admin"
  ]),
  updateUser
)

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware([
    "super_admin"
  ]),
  deleteUser
)

export default router