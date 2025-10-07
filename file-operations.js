const fs = require("fs");
const backup = function (users) {
  let currentDate = new Date();
  let fileName = `data-backup-${currentDate.getFullYear()}-${
    currentDate.getMonth() + 1
  }-${currentDate.getDate()}.json`;
  fs.writeFile(
    fileName,
    JSON.stringify(users),
    { encoding: "utf-8" },
    (err) => {
      return err;
    }
  );
};
//Assignment 1.1

//1
const data = fs.readFileSync("file.json", "utf-8");
if (!data) {
  throw new Error("there is now data");
} else {
  //   console.log(JSON.parse(data));
}
//2
const getAsyncData = function () {
  const data = fs.readFile("file.jfdson", "utf-8", (err, data) => {
    if (!data) {
      throw new Error(err);
    } else {
      console.log(JSON.parse(data));
    }
  });
};
// getAsyncData();
//3
const getPromiseData = function () {
  fs.promises
    .readFile("file.json", "utf-8")
    .then((data) => {
      console.log(JSON.parse(data));
    })
    .catch((err) => {
      console.log(err);
    });
};
// getPromiseData();
//4
const getAwaitData = async function () {
  try {
    const data = await fs.promises.readFile("file.json", "utf-8");
    console.log(JSON.parse(data));
  } catch (err) {
    console.log(err);
  }
};
// getAwaitData();
// ----------------------------------

// Assignment 1.2
const newUser = {
  id: 5,
  username: "Harry",
  email: "Harry@example.com",
  role: "user",
};
const users = JSON.parse(data);
users.push(newUser);
//async writeFile
fs.writeFile(
  "file.json",
  JSON.stringify(users),
  { encoding: "utf-8" },
  (err) => {
    if (err) {
      console.log(err);
      return;
    } else backup(users);
  }
);
//sync writeFile
// fs.writeFileSync("file.json", JSON.stringify(users));
