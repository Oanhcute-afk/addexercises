import { useState } from "react";

function FetchPost() {
  const [name, setName] = useState("");

  const addUser = async () => {
    await fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name })
    });

    alert("Thêm thành công");
    setName("");
  };

  return (
    <div>
      <h3>FETCH + ASYNC/AWAIT - POST</h3>

      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Enter name"
      />

      <button onClick={addUser}>Add User</button>
    </div>
  );
}

export default FetchPost;
