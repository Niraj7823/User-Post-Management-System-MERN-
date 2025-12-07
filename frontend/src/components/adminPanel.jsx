import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminPanel({ handleLogout }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ username: "", email: "" });

  // New states for viewing posts
  const [userPosts, setUserPosts] = useState([]);
  const [showUserPosts, setShowUserPosts] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:4000/api/v1/users/getUsers",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setUsers(res.data.users || []);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  // NEW: Fetch posts for a selected user
  const viewUserPosts = async (user) => {
    try {
      const token = localStorage.getItem("token"); // admin JWT
      const res = await axios.get(
        `http://localhost:4000/api/v1/post/user/${user._id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setUserPosts(res.data.posts);
      setSelectedUser(user);
      setShowUserPosts(true);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch user's posts");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // DELETE USER
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await axios.delete(`http://localhost:4000/api/v1/users/deleteUser/${id}`);
      setUsers(users.filter((u) => u._id !== id));
      alert("User deleted successfully");
    } catch (error) {
      console.error(error);
      alert("Error deleting user");
    }
  };

  // OPEN EDIT MODAL
  const openEditModal = (user) => {
    setEditingUser(user);
    setFormData({ username: user.username, email: user.email });
    setIsEditModalOpen(true);
  };

  // CLOSE MODAL
  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setEditingUser(null);
    setFormData({ username: "", email: "" });
  };

  // SAVE EDITED USER
  const handleSaveEdit = async () => {
    if (!formData.username.trim() || !formData.email.trim()) {
      alert("Please fill in all fields");
      return;
    }

    try {
      await axios.patch(
        `http://localhost:4000/api/v1/users/updateUser/${editingUser._id}`,
        formData
      );
      alert("User updated successfully");
      fetchUsers();
      closeEditModal();
    } catch (err) {
      console.error(err);
      alert("Failed to update user");
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-indigo-800 to-indigo-900 text-white shadow-xl">
        <div className="p-6 border-b border-indigo-700">
          <h2 className="text-2xl font-bold tracking-tight">Admin Panel</h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-indigo-700 transition-all duration-200 flex items-center space-x-3">
            <span>📊</span>
            <span>Dashboard</span>
          </button>
          <button className="w-full text-left px-4 py-3 rounded-lg bg-indigo-700 transition-all duration-200 flex items-center space-x-3">
            <span>👥</span>
            <span>Users</span>
          </button>
          <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-indigo-700 transition-all duration-200 flex items-center space-x-3">
            <span>📝</span>
            <span>Posts</span>
          </button>
          <button
            onClick={handleLogout}
            className="w-full mt-8 text-left px-4 py-3 rounded-lg bg-red-600 hover:bg-red-700 transition-all duration-200 flex items-center space-x-3"
          >
            <span>🚪</span>
            <span>Logout</span>
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-extrabold text-gray-800 mb-8">
            Manage Users
          </h1>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-600 border-t-transparent"></div>
            </div>
          ) : users.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl shadow-md">
              <p className="text-gray-500 text-lg">No users found.</p>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                        ID
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                        Username
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {users.map((user) => (
                      <tr
                        key={user._id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm text-gray-600 font-mono">
                          {user._id.slice(-8)}
                        </td>
                        <td className="px-6 py-4 font-medium text-gray-900">
                          {user.username}
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {user.email}
                        </td>
                        <td className="px-6 py-4 text-center space-x-3">
                          <button
                            onClick={() => openEditModal(user)}
                            className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white font-medium text-sm rounded-lg hover:bg-indigo-700 transition shadow-md"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(user._id)}
                            className="inline-flex items-center px-4 py-2 bg-red-600 text-white font-medium text-sm rounded-lg hover:bg-red-700 transition shadow-md"
                          >
                            Delete
                          </button>
                          {/* NEW: View Posts */}
                          <button
                            onClick={() => viewUserPosts(user)}
                            className="inline-flex items-center px-4 py-2 bg-green-600 text-white font-medium text-sm rounded-lg hover:bg-green-700 transition shadow-md"
                          >
                            View Posts
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Edit Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-fadeIn">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Edit User</h2>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) =>
                    setFormData({ ...formData, username: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                  placeholder="Enter username"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                  placeholder="Enter email"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-4 mt-8">
              <button
                onClick={closeEditModal}
                className="px-6 py-3 bg-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-400 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition shadow-md"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* NEW: User Posts Modal */}
      {showUserPosts && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 animate-fadeIn">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {selectedUser?.username}'s Posts
            </h2>
            {userPosts.length === 0 ? (
              <p className="text-gray-500">No posts found.</p>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {userPosts.map((post) => (
                  <div
                    key={post._id}
                    className="border p-4 rounded-lg shadow-sm hover:shadow-md transition"
                  >
                    <h3 className="font-semibold text-lg">{post.name}</h3>
                    <p>{post.description}</p>
                    <p className="text-sm text-gray-500">Age: {post.age}</p>
                  </div>
                ))}
              </div>
            )}
            <div className="flex justify-end mt-6">
              <button
                onClick={() => setShowUserPosts(false)}
                className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition shadow-md"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
