import { useEffect, useState } from "react";
import axios from "axios";

function Users({ handleLogout }) {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [editingUserId, setEditingUserId] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    description: "",
    age: "",
  });
  const [newUser, setNewUser] = useState({
    name: "",
    description: "",
    age: "",
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const limit = 5;

  const token = localStorage.getItem("token"); // get JWT token

  useEffect(() => {
    fetchUsers();
  }, [page]);

  // ✅ Fetch posts with token
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:4000/api/v1/post/getPosts?page=${page}&limit=${limit}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUsers(res.data.posts || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      console.error("Fetch users error:", err);
      alert("Failed to fetch users. Make sure you are logged in.");
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (user) => {
    setEditingUserId(user._id);
    setEditData({
      name: user.name || "",
      description: user.description || "",
      age: user.age || "",
    });
  };

  const cancelEdit = () => {
    setEditingUserId(null);
    setEditData({ name: "", description: "", age: "" });
  };

  const saveEdit = async () => {
    if (!editData.name.trim()) {
      alert("Name is required!");
      return;
    }

    try {
      await axios.patch(
        `http://localhost:4000/api/v1/post/updates/${editingUserId}`,
        editData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      fetchUsers();
      cancelEdit();
      alert("User updated successfully!");
    } catch (err) {
      alert("Failed to update user");
      console.error(err);
    }
  };

  // ✅ Create new post with token
  const submitNewUser = async () => {
    if (!newUser.name.trim()) {
      alert("Name is required!");
      return;
    }

    try {
      await axios.post("http://localhost:4000/api/v1/post/create", newUser, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchUsers(); // refresh list
      setNewUser({ name: "", description: "", age: "" });
      setShowAddForm(false);
      alert("User successfully added");
    } catch (error) {
      console.error("Create user error:", error);
      alert(
        error?.response?.data?.message ||
          "Failed to create user. Make sure you are logged in."
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await axios.delete(`http://localhost:4000/api/v1/post/deletePost/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Deleted successfully!");
      fetchUsers();
    } catch (err) {
      console.error("Delete error:", err);
      alert("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 py-12 px-4">
      {showAddForm && (
        <div className="mt-12 mb-20 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Subtle animated background blobs */}
          <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>

          {/* Header */}
          <div className="flex items-center gap-5 mb-10">
            <div className="h-12 w-1.5 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full shadow-lg shadow-blue-500/50"></div>
            <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Create New Post
            </h3>
          </div>

          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl ring-1 ring-white/20 overflow-hidden border border-white/20">
            <div className="p-8 sm:p-12">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submitNewUser();
                }}
                className="space-y-10"
              >
                {/* Name - Floating Label */}
                <div className="relative group">
                  <input
                    type="text"
                    id="name"
                    required
                    value={newUser.name}
                    onChange={(e) =>
                      setNewUser({ ...newUser, name: e.target.value })
                    }
                    className="peer w-full px-5 py-5 text-lg text-gray-900 bg-transparent border-2 border-gray-300/60 rounded-2xl 
                         focus:border-transparent focus:ring-4 focus:ring-blue-500/30 focus:outline-none
                         transition-all duration-300 placeholder-transparent"
                    placeholder="Name"
                  />
                  <label
                    htmlFor="name"
                    className="absolute left-5 -top-3.5 px-2 text-sm font-medium text-gray-600 bg-white 
                         transition-all duration-300 transform origin-left 
                         peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
                         peer-focus:-top-3.5 peer-focus:text-blue-600 peer-focus:text-sm"
                  >
                    Name <span className="text-red-500">*</span>
                  </label>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-5 pointer-events-none">
                    <svg
                      className="h-6 w-6 text-green-500 opacity-0 peer-valid:opacity-100 transition-opacity duration-300"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>

                {/* Description */}
                <div className="relative group">
                  <input
                    type="text"
                    id="description"
                    value={newUser.description}
                    onChange={(e) =>
                      setNewUser({ ...newUser, description: e.target.value })
                    }
                    className="peer w-full px-5 py-5 text-lg text-gray-900 bg-transparent border-2 border-gray-300/60 rounded-2xl 
                         focus:border-transparent focus:ring-4 focus:ring-indigo-500/30 focus:outline-none
                         transition-all duration-300 placeholder-transparent"
                    placeholder="Description"
                  />
                  <label
                    htmlFor="description"
                    className="absolute left-5 -top-3.5 px-2 text-sm font-medium text-gray-600 bg-white 
                         transition-all duration-300 transform origin-left 
                         peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
                         peer-focus:-top-3.5 peer-focus:text-indigo-600 peer-focus:text-sm"
                  >
                    Description (optional)
                  </label>
                </div>

                {/* Age */}
                <div className="relative group">
                  <input
                    type="number"
                    id="age"
                    required
                    min="1"
                    value={newUser.age}
                    onChange={(e) =>
                      setNewUser({ ...newUser, age: e.target.value })
                    }
                    className="peer w-full px-5 py-5 text-lg text-gray-900 bg-transparent border-2 border-gray-300/60 rounded-2xl 
                         focus:border-transparent focus:ring-4 focus:ring-purple-500/30 focus:outline-none
                         transition-all duration-300 placeholder-transparent"
                    placeholder="Age"
                  />
                  <label
                    htmlFor="age"
                    className="absolute left-5 -top-3.5 px-2 text-sm font-medium text-gray-600 bg-white 
                         transition-all duration-300 transform origin-left 
                         peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
                         peer-focus:-top-3.5 peer-focus:text-purple-600 peer-focus:text-sm"
                  >
                    Age <span className="text-red-500">*</span>
                  </label>
                </div>

                {/* Buttons */}
                <div className="flex flex-col-reverse sm:flex-row gap-5 pt-8">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="w-full px-8 py-4 font-semibold text-gray-700 bg-white/70 backdrop-blur-md border border-gray-300/50 rounded-2xl
                         hover:bg-gray-100/80 hover:border-gray-400 focus:outline-none focus:ring-4 focus:ring-gray-300/50
                         active:scale-95 transition-all duration-300 shadow-lg"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="relative w-full px-10 py-4 font-bold text-white rounded-2xl overflow-hidden group
                         bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600
                         hover:shadow-2xl hover:shadow-purple-500/40 focus:outline-none focus:ring-4 focus:ring-purple-500/40
                         active:scale-95 transform transition-all duration-300"
                  >
                    {/* Shiny moving gradient overlay */}
                    <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 skew-x-12"></span>
                    <span className="relative flex items-center justify-center gap-3">
                      <span>Save Post</span>
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </span>
                  </button>
                </div>
              </form>
            </div>

            {/* Gradient footer bar with subtle animation */}
            <div
              className="h-2 bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-600 
                      animate-pulse-slow"
            ></div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-6">
          <h1 className="text-4xl font-extrabold text-gray-800">
            Post Management
          </h1>

          <div className="flex gap-4">
            {/* ADD USER BUTTON */}
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-linear-to-r from-blue-600 to-indigo-600 
                 hover:from-blue-700 hover:to-indigo-700 
                 text-white font-bold py-3 px-8 rounded-xl 
                 shadow-lg transform hover:scale-105 
                 transition duration-200 flex items-center gap-3"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Add New Post
            </button>

            {/* LOGOUT BUTTON */}
            <button
              onClick={() => {
                handleLogout;
                localStorage.removeItem("isLoggedIn");
                localStorage.removeItem("token");
                window.location.href = "/login";
              }}
              className="bg-gradient-to-r from-red-500 to-red-600 
                 hover:from-red-600 hover:to-red-700 
                 text-white font-bold py-3 px-8 rounded-xl 
                 shadow-lg transform hover:scale-105 
                 transition duration-200 flex items-center gap-3"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H6a2 
             2 0 01-2-2V7a2 2 0 012-2h5a2 2 0 012 2v1"
                />
              </svg>
              Logout
            </button>
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
          </div>
        ) : users.length === 0 ? (
          <div className="text-center py-20 text-gray-500 text-xl">
            No Post found.
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-1">
            {users.map((user) => (
              <div
                key={user._id}
                className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
              >
                <div className="p-8">
                  {editingUserId === user._id ? (
                    /* === EDIT MODE === */
                    <div className="space-y-5 animate-fadeIn">
                      <h3 className="text-2xl font-bold text-indigo-700 mb-6">
                        Edit Post
                      </h3>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Name
                        </label>
                        <input
                          type="text"
                          value={editData.name}
                          onChange={(e) =>
                            setEditData({ ...editData, name: e.target.value })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 transition"
                          placeholder="Enter name"
                          autoFocus
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Description
                        </label>
                        <textarea
                          value={editData.description}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              description: e.target.value,
                            })
                          }
                          rows="3"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 transition resize-none"
                          placeholder="Enter description"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Age
                        </label>
                        <input
                          type="number"
                          value={editData.age}
                          onChange={(e) =>
                            setEditData({ ...editData, age: e.target.value })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 transition"
                          placeholder="Enter age"
                        />
                      </div>

                      <div className="flex gap-4 pt-4">
                        <button
                          onClick={saveEdit}
                          className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-3 rounded-lg shadow-md transform hover:scale-105 transition"
                        >
                          Save Changes
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 rounded-lg shadow-md transition"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* === VIEW MODE === */
                    <div className="flex justify-between items-start gap-6">
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-800">
                          {user.name || "Unnamed"}
                        </h3>
                        <p className="text-gray-600 mt-3 text-lg leading-relaxed">
                          {user.description || "No description available."}
                        </p>
                        <p className="text-gray-500 mt-4">
                          <span className="font-semibold text-gray-700">
                            Age:
                          </span>{" "}
                          {user.age || "N/A"}
                        </p>
                      </div>

                      <div className="flex flex-col gap-3">
                        <button
                          onClick={() => startEdit(user)}
                          className="bg-yellow-500 hover:bg-yellow-600 text-white p-4 rounded-xl shadow-lg transform hover:scale-110 transition duration-200"
                          title="Edit User"
                        >
                          <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M11 5H6a2 2 0 0 0 -2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-5m -1.414 -9.414a2 2 0 1 1 2.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                            />
                          </svg>
                        </button>

                        <button
                          onClick={() => handleDelete(user._id)}
                          className="bg-red-500 hover:bg-red-600 text-white p-4 rounded-xl shadow-lg transform hover:scale-110 transition duration-200"
                          title="Delete User"
                        >
                          <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 7l-.867 12.142A2.175 2.175 0 0 1 16.138 21H7.862
       a2.175 2.175 0 0 1 -2.133 -1.858L5 7
       m5 4v6
       m4-6v6
       m1-10V4a1 1 0 0 0 -1 -1h-4a1 1 0 0 0 -1 1v3
       m-3 0h12"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="flex justify-center items-center mt-16 gap-6">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className={`px-8 py-4 rounded-xl font-bold text-lg transition ${
              page === 1
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg transform hover:scale-105"
            }`}
          >
            Previous
          </button>

          <span className="text-xl font-semibold text-gray-700">
            Page <span className="text-indigo-600">{page}</span> of{" "}
            <span className="text-indigo-600">{totalPages}</span>
          </span>

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className={`px-8 py-4 rounded-xl font-bold text-lg transition ${
              page === totalPages
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg transform hover:scale-105"
            }`}
          >
            Next
          </button>
        </div>
      </div>

      {/* Simple fade-in animation */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }
      `}</style>
    </div>
  );
}

export default Users;
