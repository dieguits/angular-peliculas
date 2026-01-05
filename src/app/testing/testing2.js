setTimeout(() => {
  console.log(2, "Perex");
}, 0);

Promise.resolve(2).then((i) => {
  console.log(i, "Promise Testing");
});

new Promise((resolve, reject) => {
  resolve(1);
})
  .then((i) => {
    console.log(i, "A");
    return "Diego";
  })
  .then((i) => {
    console.log(i, "B");
    return "Andres";
  })
  .then((i) => {
    console.log(i, "C");
    return "Jhon";
  })
  .finally((i) => {
    console.log(i, "Lucas");
  });

console.log("this is letter AA");
