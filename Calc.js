const fs = require("node:fs/promises");

async function example() {
  try {
    const data = await fs.readFile("calc.txt", { encoding: "utf8" });

    const array = data.split(/\r?\n/);
    for (let index = 0; index < array.length; index++) {
      const element = array[index].replaceAll(" ", "");
      if (element.includes("+")) {
        const parts = element.split("+");
        const number = parts.map(Number);
        const result = number[0] + number[1];
        console.log(`${element} = ${result}`);
      } else if (element.includes("-")) {
        const parts = element.split("-");
        const number = parts.map(Number);
        const result = number[0] - number[1];
        console.log(`${element} = ${result}`);
      } else if (element.includes("*")) {
        const parts = element.split("*");
        const number = parts.map(Number);
        const result = number[0] * number[1];
        console.log(`${element} = ${result}`);
      } else if (element.includes("/")) {
        const parts = element.split("/");
        const number = parts.map(Number);
        const result = number[0] / number[1];
        console.log(`${element} = ${result}`);
      } else {
        console.log(element);
      }
    }
  } catch (err) {
    console.error(err);
  }
}
example();
