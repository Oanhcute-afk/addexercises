import axios from "axios";
import { useState } from "react";

function AxiosDelete() {
  const [id, setId] = useState("");

  const deleteUser = () => {
    axios.delete(
      `https://jsonplaceholder.typicode.com/users/${id}`
    );

    alert("Đã xóa user");
    setId("");
  };

  return (
    <div>
      <h3>AXIOS - DELETE</h3>

      <input
        value={id}
        onChange={e => setId(e.target.value)}
        placeholder="Enter user ID"
      />

      <button onClick={deleteUser}>Delete</button>
    </div>
  );
}

export default AxiosDelete;
