// 1. A library: YOU call it, when you want.
function shout(text) {
  return text.toUpperCase() + "!";
}

console.log(shout("hello seekers"));

// 2. A tiny "framework": IT calls YOU.
function runApp(app) {
  console.log("framework: starting");
  const data = app.load();
  console.log("framework: rendering");
  console.log(app.render(data));
  console.log("framework: done");
}

// You only fill in the blanks it asks for.
runApp({
  load() {
    return ["Nairobi", "Lagos", "Accra"];
  },
  render(cities) {
    return "Cities: " + cities.join(", ");
  },
});
