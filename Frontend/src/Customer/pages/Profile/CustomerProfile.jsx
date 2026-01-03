export default function CustomerProfile() {
    const user = {
        name: "John Doe",
        email: "john@example.com",
        role: "User",
    };

    return (
        <div className="max-w-md mx-auto bg-purple-950 bg-opacity-90 p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4">👤 Profile</h2>
            <div className="space-y-3">
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Role:</strong> {user.role}</p>
            </div>
            <button className="mt-4 px-4 py-2 bg-purple-700 hover:bg-purple-600 rounded-lg">
                Update Profile
            </button>
        </div>
    );
}
