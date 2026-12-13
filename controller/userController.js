const crypto = require("crypto");
const Task = require("../model/task");

exports.getAddTaskPage = (req, res) => {
  res.render("user/addTask", {
    title: "add task",
  });
};

exports.postNewTaskInfo = (req, res) => {
  //   console.log("received values", req.body);

  const taskTitle = req.body.taskTitle,
    taskDesc = req.body.taskDesc,
    taskMember = req.body.taskMember,
    taskDate = req.body.taskDate,
    taskCompletionDate = "";

  if (!taskTitle || !taskDesc || !taskMember || !taskDate) {
    console.log("All fields are mandatory");
    return res.redirect("/add-task");
  }

  if (!Number.isInteger(Number(taskMember)) || Number(taskMember) < 1) {
    console.log("Enter a valid number for number of task members");
    return res.redirect("/add-task");
  }

  const taskId = crypto.randomUUID();
  const taskData = new Task(
    taskId,
    taskTitle,
    taskDesc,
    taskMember,
    taskDate,
    taskCompletionDate,
  );

  taskData.saveData((err) => {
    if (err) {
      console.log("Error in submitting data: ", err);
      return res.redirect("/add-task");
    }
    console.log("Task added successfully");
    return res.redirect("/view-task");
  });
};

exports.getViewTaskPage = (req, res) => {
  Task.fetchData((task) => {
    // console.log("Fetched task: ", task);
    res.render("user/viewTask", {
      title: "view task",
      data: task,
    });
  });
};

exports.getEditTaskPage = (req, res) => {
  let tId = req.params.task_id;
  Task.getTaskById(tId, (err, task) => {
    if (err) {
      res.write("Task not found");
      res.end();
    }

    console.log("Task to be edited: ", task);

    res.render("user/editTask", {
      title: "edit task",
      data: task,
    });
  });
};

exports.postEditTaskInfo = (req, res) => {
  console.log("Received new data: ", req.body);
  const { taskId, taskDesc, taskMember, taskCompletionDate } = req.body;

  if (!taskId || !taskDesc || !taskMember || !taskCompletionDate) {
    console.log("All fields are mandatory");
    return res.redirect(`/edit-task/${taskId}`);
  }

  if (!Number.isInteger(Number(taskMember)) || Number(taskMember) < 1) {
    console.log("Enter a valid number of team members");
    return res.redirect(`/edit-task/${taskId}`);
  }

  Task.editData(taskId, req.body, (err, updatedTask) => {
    if (err) {
      res.write("<p>Something went wrong</p>");
      res.end();
    }
    console.log("Task updated");
    res.redirect("/view-task");
  });
};

exports.getDeleteTask = (req, res) => {
  let taskId = req.params.task_id;

  Task.deleteTask(taskId, (err, isDeleted) => {
    if (err) {
      res.write("<p>Something went wrong</p>");
      res.end();
    }
    console.log("Task deleted");
    res.redirect("/view-task");
  });
};
