const fs = require("node:fs");

function writeToFile(products, path) {
  fs.writeFileSync(path, JSON.stringify(products), "utf8", (err) => {
    if (err) {
      console.log(err);
      process.exit(1);
    }
  });
}

module.exports = { writeToFile };
