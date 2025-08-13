import type { User } from '../types';

interface UserCardProps {
  user: User;
}

export default function UserCard({ user }: UserCardProps) {
  const getRoleBadgeColor = (role: string) => {
    switch (role.toLowerCase()) {
      case 'admin':
        return 'bg-red-100 text-red-800';
      case 'customer':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center space-x-4">
        <img
          src={user.avatar}
          alt={user.name}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(user.role)}`}>
              {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
            </span>
          </div>
          <p className="text-gray-600 text-sm">{user.email}</p>
          <div className="mt-3 flex space-x-2">
            <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
              View Profile
            </button>
            <span className="text-gray-300">•</span>
            <button className="text-gray-600 hover:text-gray-800 text-sm font-medium">
              Send Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}