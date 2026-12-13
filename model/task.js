const fileSystem = require("fs");
const path = require("path");

const fileLocation = path.join(__dirname, "..", "data", "taskData.json");

module.exports = class Task {
  constructor(
    taskId,
    taskTitle,
    taskDesc,
    taskMember,
    taskDate,
    taskCompletionDate,
  ) {
    ((this.taskId = taskId),
      (this.taskTitle = taskTitle),
      (this.taskDesc = taskDesc),
      (this.taskMember = taskMember),
      (this.taskDate = taskDate),
      (this.taskCompletionDate = taskCompletionDate));
  }

  saveData(callback) {
    fileSystem.readFile(fileLocation, (err, fileContent) => {
      if (err) {
        return callback(err);
      }

      try {
        let taskData = JSON.parse(fileContent);

        const isDuplicate = taskData.some(
          (task) =>
            task.taskTitle.toLowerCase() === this.taskTitle.toLowerCase(),
        );

        if (isDuplicate) {
          return callback(new Error("Task title already exists!"));
        }

        console.log("Data to be added: ", this);

        taskData.push(this);

        fileSystem.writeFile(fileLocation, JSON.stringify(taskData), (err) => {
          if (err) {
            console.log("Error to write file: ", err);
            return callback(err);
          } else {
            console.log("Saving data done");
            callback(null);
          }
        });
      } catch (error) {
        console.log("Error while processing the task data: ", error);
        callback(error);
      }
    });
  }

  static fetchData(callback) {
    fileSystem.readFile(fileLocation, (err, fileContent) => {
      if (err) {
        return callback([]);
      }

      try {
        callback(JSON.parse(fileContent));
      } catch (error) {
        console.log(error);
        callback([]);
      }
    });
  }

  static getTaskById(id, callback) {
    fileSystem.readFile(fileLocation, (err, fileContent) => {
      if (err) {
        return callback(err, null);
      }
      try {
        const taskArray = JSON.parse(fileContent);
        const task = taskArray.find((task) => task.taskId === id);

        if (!task) {
          console.log("Task to be edited not found !!!");
          return callback(null, null);
        }

        callback(null, task);
      } catch (error) {
        callback(error, null);
      }
    });
  }

  static editData(id, updatedData, callback) {
    fileSystem.readFile(fileLocation, (err, fileContent) => {
      if (err) {
        return callback(err, null);
      }
      try {
        const taskArray = JSON.parse(fileContent);

        const index = taskArray.findIndex((task) => task.taskId === id);

        console.log("Index of the task to be edited: ", index);

        if (index === -1) {
          console.log("Task not found");
          return callback(null, null);
        }

        let newValue = { ...taskArray[index], ...updatedData };

        taskArray.splice(index, 1, newValue);

        console.log("New task array: ", taskArray);

        fileSystem.writeFile(fileLocation, JSON.stringify(taskArray), (err) => {
          if (err) {
            return callback(err, null);
          }
          console.log("Task updated successfully !!!");
          callback(null, taskArray[index]);
        });
      } catch (error) {
        callback(error, null);
      }
    });
  }

  static deleteTask(id, callback) {
    fileSystem.readFile(fileLocation, (err, fileContent) => {
      if (err) {
        return callback(err, false);
      }
      try {
        const taskArray = JSON.parse(fileContent);

        let updatedTaskArray = taskArray.filter((task) => task.taskId !== id);

        fileSystem.writeFile(
          fileLocation,
          JSON.stringify(updatedTaskArray),
          (err) => {
            if (err) {
              return callback(err, false);
            }
            console.log("Task deleted successfully !!!");
            callback(null, true);
          },
        );
      } catch (error) {
        callback(error, false);
      }
    });
  }
};
