setTimeout(() => {
  console.log("Primer WepApi");
}, 0);

new Promise((resolve, reject) => {
  resolve("B");
  setTimeout(() => {
    reject("Error message here");
  }, 0);
})
  .then((val) => {
    console.log(val);
  })
  .catch((error) => {
    console.log(error);
  });

Promise.resolve("A").then(console.log);

console.log("C");

const promise1 = Promise.resolve("AA");
const promise2 = Promise.reject("Error");
const promise3 = Promise.resolve("B");

Promise.allSettled([promise1, promise2, promise3]).then((values) => {
  console.log(values[1].reason);
});

Promise.all([promise1, promise2, promise3]).then((values) => {
  console.log(values[1]);
});

///////////////////////////////////////////////////////////////////////

class Logger {
  foo = "foo";
  rah = "rah";

  loggerA = () => {
    console.log(this.foo);
  };

  loggerB() {
    console.log(this.rah);
  }
}

const loggera = new Logger();

setTimeout(loggera.loggerB(), 200);
setTimeout(loggera.loggerA.bind(loggera), 100);

console.log(laVar());
function laVar() {
  return 30;
}
