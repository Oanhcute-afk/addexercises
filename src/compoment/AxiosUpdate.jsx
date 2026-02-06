import axios from "axios";
import { useState } from "react";

function AxiosUpdate() {
  const [id, setId] = useState("");
  const [email, setEmail] = useState("");

  const updateUser = async () => {
    const res = await axios.put(
      `https://jsonplaceholder.typicode.com/users/${id}`,
      {
        email
      }
    );

    console.log("Updated:", res.data);
    alert("Update thành công");
  };

  return (
    <div>
      <h3>AXIOS - UPDATE</h3>

      <input
        placeholder="User ID"
        value={id}
        onChange={e => setId(e.target.value)}
      />

      <input
        placeholder="New email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <button onClick={updateUser}>Update</button>
    </div>
  );
}

export default AxiosUpdate;
