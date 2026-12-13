const express = require("express");
const {
  getAddTaskPage,
  postNewTaskInfo,
  getViewTaskPage,
  getEditTaskPage,
  postEditTaskInfo,
  getDeleteTask,
} = require("../controller/userController");

const userRouter = express.Router();

userRouter.get("/add-task", getAddTaskPage);
userRouter.post("/submitNewTask", postNewTaskInfo);
userRouter.get("/view-task", getViewTaskPage);
userRouter.get("/edit-task/:task_id", getEditTaskPage);
userRouter.post("/editTask", postEditTaskInfo);
userRouter.get("/delete-task/:task_id", getDeleteTask);

module.exports = userRouter;
