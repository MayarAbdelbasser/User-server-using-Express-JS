const express = require("express");
const app = express();

//backup function
const backup = function (users) {
  let currentDate = new Date();
  let fileName = `data-backup-${currentDate.getFullYear()}-${
    currentDate.getMonth() + 1
  }-${currentDate.getDate()}.json`;
  fs.writeFile(
    `./backups/${fileName}`,
    JSON.stringify(users),
    { encoding: "utf-8" },
    (err) => {
      return err;
    }
  );
};
//update users
const updateUsersFile = () => {
  fs.writeFile(
    "users.json",
    JSON.stringify(users),
    { encoding: "utf-8" },
    (err) => {
      if (err) {
        console.log(err);
        return;
      } else backup(users);
    }
  );
};

//fs
const fs = require("fs");
const data = fs.readFileSync("users.json", "utf-8");
const users = JSON.parse(data);

//JSON parsing middleware
app.use(express.json());

//data validation middleware
const dataValidation = function (req, res, next) {
  let { id, username, email, role } = req.body;
  if (!username || !email || !role) {
    return res.status(400).json({ message: "Please add the necessary data" });
  }
  if (id) {
    return res.status(400).json({ message: "ID is automatically added" });
  }

  //name validation
  if (username.length < 3) {
    return res
      .status(400)
      .json({ message: "Username should contain 3 letters or more" });
  }
  //email validation
  if (!/@/gi.test(email)) {
    return res.status(400).json({ message: "Please enter valid email" });
  }
  next();
};

//logger handler
app.use((req, res, next) => {
  console.log("Time:", new Date().toISOString());
  next();
});

//get all users
app.get("/users", (req, res) => {
  res
    .status(200)
    .json({ message: "All users fetched successfully", data: users });
});

//count users
app.get("/users/count", (req, res) => {
  let obj = users.reduce((acc, user) => {
    acc[user.role] == undefined ? (acc[user.role] = 1) : (acc[user.role] += 1);
    return acc;
  }, {});
  res.json({ message: "Count of user role", data: obj });
});

//get user by username
app.get("/users/search", (req, res) => {
  let { username } = req.query;
  let newUsers = users.filter((user) =>
    user.username.toLowerCase().includes(username.toLocaleLowerCase())
  );
  if (!newUsers.length) {
    return res.status(404).json({ message: "Username not found" });
  }
  res.json({ message: newUsers });
});

//get user by id
app.get("/users/:id", (req, res) => {
  let { id } = req.params;
  let user = users.find((user) => user.id == id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res
    .status(200)
    .json({ message: "the desired user fetched successfully ", data: user });
});

//add new user
app.post("/users", dataValidation, (req, res) => {
  let { username, email, role } = req.body;
  let id = users.length + 1;
  const newUser = {
    id,
    username,
    email,
    role,
  };
  users.push(newUser);
  updateUsersFile();
  res.status(201).json({ message: "User added successfully", data: newUser });
});

//update user
app.put("/users/:id", dataValidation, (req, res) => {
  let { id } = req.params;
  let { username, email, role } = req.body;
  let user = users.find((user) => user.id == id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  let userIndex = users.indexOf(users.find((user) => user.id == id));
  const newUser = {
    id,
    username,
    email,
    role,
  };
  users.splice(userIndex, 1, newUser);
  updateUsersFile();
  res
    .status(200)
    .json({ message: "the desired user updated successfully ", data: newUser });
});

//delete user
app.delete("/users/:id", (req, res) => {
  let { id } = req.params;
  let userIndex = users.indexOf(users.find((user) => user.id == id));
  if (userIndex == -1) {
    return res.status(404).json({ message: "User not found" });
  }
  let deletedUser = users.splice(userId, 1);
  updateUsersFile();
  res.status(200).json({
    message: "User deleted successfully",
    data: deletedUser,
  });
});

//port
app.listen(3000, () => {
  console.log("Server is now working on port 3000");
});
