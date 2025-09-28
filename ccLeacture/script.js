document.querySelector("form").addEventListener("submit",getData);
  function getData(e){
    e.preventDefault()
    const taskName = document.querySelector("#task").value;
    const taskPriority = document.querySelector("#priority").value;
    let taskObj = {
      taskName,
      taskPriority,
    };
    displayTable(taskObj);
  }
  function displayTable(ele){
    let row = document.createElement("tr");
    const td1 = document.createElement("td");
    td1.innerText = ele.taskName;
    const td2 = document.createElement("td");
    td2.innerText = ele.taskPriority;
    const td3 = document.createElement("td");
    td3.innerText = "Add Fav";
    row.append(td1,td2,td3);
    document.querySelector("tbody").append(row)
  }