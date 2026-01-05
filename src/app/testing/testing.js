// First way
function operation(value1, value2, op) {
  const result = value1 + value2;
  return setTimeout(() => {
    op(result);
  }, 300);
}

const result = operation(1, 4, (result) => {
  console.log(result);
});

// Second way
const simple = (value1, value2, op) => {
  return op(value1, value2);
};

const something = simple(1, 4, (a, b) => {
  const result = a + b;
  return result;
});

console.log("Doing something:::: ", something);

// Last but not least way
const promiseFunction = (value1, value2) => {
  const result = value1 + value2;
  return new Promise((resolve) => {
    resolve(result);
  });
};

promiseFunction(2, 3).then((value) => console.log(value));

let consol = Symbol(10);

const some = () => {
  var result = 3 + 5;
};

const valueOut = 5;

function somefunct() {
  function somethingelse() {
    console.log("inside function");
    console.log(valueOut);
    const result = 10;
  }
}

somethingelse();

function validate(value) {
  return new Promise((resolve, reject) => {
    console.log("value out:::: ", valueOut);
    if (value > 4) {
      resolve(5);
    } else {
      reject(`This value ${value} is not allowed in the function`);
    }
  });
}

validate(4)
  .then((value) => {
    console.log("Then value here ::::", value);
  })
  .catch((error) => {
    console.error(error);
  })
  .finally(() => {
    console.log("operation finished!");
  });

if (undefined === null) {
  console.log("off course");
}
