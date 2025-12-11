function call() {
  let edges = [
    ["Tirunelveli", "Madurai", 2],
    ["Madurai", "Tirunelveli", 2],
    ["Madurai", "Trichy", 2],
    ["Trichy", "Chennai", 3],
    ["Madurai", "Coimbatore", 3],
    ["Coimbatore", "Chennai", 3],
    ["Madurai", "Salem", 3],
    ["Salem", "Bangalore", 2],
    ["Chennai", "Bangalore", 2],
    ["Bangalore", "Mumbai", 3],
    ["Chennai", "Mumbai", 5],
    ["Coimbatore", "Bangalore", 3],
  ];

  const graph = {};
  for (let [from, to] of edges) {
    if (!graph[from]) graph[from] = [];
    graph[from].push(to);
  }
  console.log(graph);
  function allpath(start, end) {
    let final = [];
    const visited = {};
    const path = [];

    function dfs(node) {
      visited[node] = true;
      path.push(node);

      if (node === end) {
        final.push([...path]);
      } else {
        for (let j of graph[node] || []) {
          if (!visited[j]) {
            dfs(j);
          }
        }
      }
      path.pop();
      visited[node] = false;
    }

    dfs(start);
    return final;
  }
  let startcity = document.getElementById("start").value;
  let endcity = document.getElementById("end").value;
  let a = allpath(startcity, endcity);
  for (let i = 0; i < a.length; i++) {
    console.log(a[i]);
  }
  let min = 1000;
  for (let i = 0; i < a.length; i++) {
    let pdays = 0;
    for (let j = 1; j < a[i].length; j++) {
      for (let k = 0; k < edges.length; k++) {
        if (a[i][j - 1] == edges[k][0] && a[i][j] == edges[k][1]) {
          pdays += edges[k][2];
          break;
        }
      }
    }
    if (min > pdays) {
      min = pdays;
    }
  }

  const today = new Date();
  function finaldate(today, nodays) {
    for (let i = 0; i < nodays; i++) {
      let d = today.toDateString();
      d = d.split(" ");
      if (d[0] == "Sat") {
        today.setDate(today.getDate() + 2);
      } else if (d[0] == "Fri") {
        today.setDate(today.getDate() + 3);
      } else {
        today.setDate(today.getDate() + 1);
      }
    }
    const now = new Date();
    if (now.toDateString() == today.toDateString() && nodays == 0) {
      return "Route Not Found";
    } else {
      return (
        "The Final date to reach " +
        endcity +
        " from " +
        startcity +
        " is " +
        today.toDateString()
      );
    }
  }
  let b = document.getElementById("currentdate");
  b.textContent = "Today's Date : " + today.toDateString();
  document.getElementById("destdate").textContent = finaldate(today, min);
}
