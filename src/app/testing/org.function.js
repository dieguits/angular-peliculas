// input: ((([[[{{{}}}]]])))

const stack = [];
const shapes = {
  "(": ")",
  "[": "]",
  "{": "}",
};

function validate(valueInput) {
  // [...valueInput].every((item) => {
  for (const item of valueInput) {
    if (["(", "{", "["].includes(item)) {
      stack.push(item);
    } else if ([")", "}", "]"].includes(item)) {
      if (stack.length == 0) {
        return false;
      } else {
        stack.pop(item);
      }
      // if (stack.pop(item) !== shapes[item]) {
      // return false;
      // }
    }

    console.log("this is the stack:: ", stack);

    // if (shapes.curly < 0 || shapes.parenthesis < 0 || shapes.square < 0) {
    //   return false;
    // }

    // switch (item) {
    //   case "[":
    //     shapes.square += 1;
    //     return true;

    //   case "]":
    //     shapes.square -= 1;
    //     return true;

    //   case "(":
    //     shapes.parenthesis += 1;
    //     return true;

    //   case ")":
    //     shapes.parenthesis -= 1;
    //     return true;

    //   case "{":
    //     shapes.curly += 1;
    //     return true;

    //   case "}":
    //     shapes.curly -= 1;
    //     return true;
    // }
  }
  // });

  // if (shapes.curly !== 0 || shapes.parenthesis !== 0 || shapes.square !== 0) {
  //   return false;
  // }

  console.log("this is the stack:::: ", stack);

  if (stack.length > 0) {
    return false;
  }

  return true;
}

const result = validate("[](({{))}}");

console.log("this is the result::: ", result);
