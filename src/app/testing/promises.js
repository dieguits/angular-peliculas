//Promise.all/Promise.allSettled

const promise1 = Promise.resolve(1);
const promise = new Promise((resolve) => {
  setTimeout(() => {
    resolve("New oneeeeee:: ");
    return 0, 1;
  }, 0);
});
const promise2 = Promise.resolve(2);
const promise3 = new Promise((reject) => {
  reject("This is a strange error :)");
});

Promise.all([promise, promise1, promise2, promise3]).then((values) => {
  console.log(values);
});

Promise.allSettled([promise, promise1, promise3, promise2])
  .then((values) => {
    console.log(values);
    return values[0];
  })
  .catch((error) => {
    console.log("THIS IS THE ERROR::: ", error);
  })
  .then((item) => {
    console.log("this is the value::: ", item);
  });
