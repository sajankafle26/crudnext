"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export default function Page() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  /* ================= FETCH USERS ================= */
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/users");
      setUsers(res.data);
    } catch {
      alert("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  /* ================= ADD / UPDATE ================= */
 const onSubmit = async (data) => {
  try {
    if (editId) {
      console.log("Updating ID:", editId); // 🔍 DEBUG
      await axios.put(`/api/users/${editId}`, data);
    } else {
      await axios.post("/api/users", data);
    }

    reset();
    setEditId(null);
    fetchUsers();
  } catch (error) {
    alert(error.response?.data?.message || "Operation failed");
  }
};


  /* ================= EDIT ================= */
  const editUser = (user) => {
    setEditId(user._id);
    setValue("name", user.name);
    setValue("email", user.email);
  };

  /* ================= DELETE ================= */
  const deleteUser = async (id) => {
 // console.log("Deleting ID:", id); // 🔍 DEBUG

  if (!id) {
    alert("Invalid ID");
    return;
  }

  if (!confirm("Are you sure?")) return;

  try {
    await axios.delete(`/api/users/${id}`);
    fetchUsers();
  } catch (error) {
    alert(error.response?.data?.message || "Delete failed");
  }
};

  /* ================= CANCEL EDIT ================= */
  const cancelEdit = () => {
    reset();
    setEditId(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">

        {/* ================= FORM ================= */}
        <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">
            {editId ? "Update User" : "Add User"}
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Enter name"
                {...register("name", { required: "Name is required" })}
                className="w-full border rounded-lg p-3"
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
            </div>

            <div>
              <input
                type="email"
                placeholder="Enter email"
                {...register("email", { required: "Email is required" })}
                className="w-full border rounded-lg p-3"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
              >
                {editId ? "Update" : "Submit"}
              </button>

              {editId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="bg-gray-500 text-white px-6 py-2 rounded-lg"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* ================= TABLE ================= */}
        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">
            User List
          </h2>

          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="border p-3">S.No</th>
                <th className="border p-3">Name</th>
                <th className="border p-3">Email</th>
                <th className="border p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading && (
                <tr>
                  <td colSpan="4" className="text-center p-4">
                    Loading...
                  </td>
                </tr>
              )}

              {!loading && users.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center p-4 text-gray-500">
                    No users found
                  </td>
                </tr>
              )}

              {!loading &&
                users.map((u, index) => (
                  <tr key={u._id}>
                    <td className="border p-3">{index + 1}</td>
                    <td className="border p-3">{u.name}</td>
                    <td className="border p-3">{u.email}</td>
                    <td className="border p-3 flex gap-2 justify-center">
                      <button
                        onClick={() => editUser(u)}
                        className="bg-yellow-500 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteUser(u._id)}
                        className="bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
