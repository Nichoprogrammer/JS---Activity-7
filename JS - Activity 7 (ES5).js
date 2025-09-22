function Desk(name) {
  var obj = {
    name: name,
    x: 0,
    y: 0,
    color: "black",
    mov: function (x, y) {
      obj.x = x;
      obj.y = y;
    },
    updateColor: function (new_color) {
      obj.color = new_color;
    },
  };
  return obj;
}

var desk1 = Desk("oak desk");
var desk2 = Desk("maple desk");
desk1.updateColor("brown");
// desk2.updateColor("Blue");
// desk1.mov(3, 5)
// desk2.mov(1, 4)

console.log(desk1);
console.log(desk2);
