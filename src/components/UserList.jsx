import { useState } from "react";
import data from "../api/api.json";

const UserList = () => {
  const [emailInput, setEmailInput] = useState("");
  const [isValidEmail, setIsValidEmail] = useState(false);
  const [error, setError] = useState(false);

  const handleCheckEmail = () => {
    const users = data.some((user) => user.email === emailInput);
    if (users) {
      setIsValidEmail(users);
    } else {
      setError("Email not found!");
    }
  };

  return (
    <div className=" p-4  shadow-amber-100">
      <div className="m-2 border-1 rounded">
        <h1 className="my-2 text-lg">Check Email</h1>

        <input
          type="email"
          placeholder="Enter your email"
          formNoValidate
          value={emailInput}
          onChange={(e) => setEmailInput(e.target.value)}
          className="border p-2 rounded mr-2"
        />
        <button
          onClick={handleCheckEmail}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Show Users
        </button>
        <p className="p-2 text-sm text-red-500">{error}</p>
      </div>

      {isValidEmail && (
        <div className="m-2 border-1 rounded">
          <h2 className="text-lg font-semibold mb-2">User List</h2>
          <table className="border-collapse border w-full">
            <thead>
              <tr className="bg-gray-600">
                <th className="border px-2 py-1">ID</th>
                <th className="border px-2 py-1">Username</th>
                <th className="border px-2 py-1">Full Name</th>
                <th className="border px-2 py-1">Email</th>
                <th className="border px-2 py-1">Position</th>
              </tr>
            </thead>
            <tbody>
              {data.map((user) => (
                <tr className="hover:bg-gray-600" key={user.id}>
                  <td className="border px-2 py-1">{user.id}</td>
                  <td className="border px-2 py-1">{user.username}</td>
                  <td className="border px-2 py-1">{user.fullName}</td>
                  <td className="border px-2 py-1">{user.email}</td>
                  <td className="border px-2 py-1">{user.position}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserList;
