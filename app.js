const calculator = {
  x: 0,
  y: 0,
  history: [],

  setValues(a, b) {
    this.x = a;
    this.y = b;
  },

  add() {
    const result = this.x + this.y;
    this.saveHistory("+", result);
    return result;
  },

  substract() {
    const result = this.x - this.y;
    this.saveHistory("-", result);
    return result;
  },

  multiply() {
    const result = this.x * this.y;
    this.saveHistory("*", result);
    return result;
  },

  division() {
    const result = this.x / this.y;
    this.saveHistory("/", result);
    return result;
  },

  saveHistory(operation, result) {
    this.history.push({
      x: this.x,
      y: this.y,
      result,
      operation,
    });
  },

  showHistory() {
    console.log("İşlem Geçmişi");
    this.history.forEach((item, index) => {
      console.log(
        `${index + 1}.islem : ${item.x} ${item.operation} ${item.y} = ${
          item.result
        }`
      );
    });
  },
};

calculator.setValues(12, 5);
console.log(calculator.add());
calculator.setValues(19, 22);
console.log(calculator.add());
console.log(calculator.multiply());
calculator.setValues(33, 15);
console.log(calculator.substract());
calculator.setValues(35, 7);
console.log(calculator.division());
calculator.showHistory();
