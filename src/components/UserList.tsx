import type { User } from '../types';
import UserCard from './UserCard';
import Pagination from './Pagination';

interface UserListProps {
  users: User[];
  allUsers: User[];
  onBack: () => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function UserList({ users, allUsers, onBack, currentPage, totalPages, onPageChange }: UserListProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Products
        </button>
        
        <div className="text-right">
          <h1 className="text-3xl font-bold text-gray-900">Users</h1>
          <p className="text-gray-600 mt-1">
            Showing {users.length} of {allUsers.length} users
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />

      <div className="mt-12 bg-gray-50 rounded-lg p-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-gray-900">{allUsers.length}</div>
            <div className="text-gray-600 text-sm">Total Users</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-red-600">
              {allUsers.filter(u => u.role.toLowerCase() === 'admin').length}
            </div>
            <div className="text-gray-600 text-sm">Admins</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">
              {allUsers.filter(u => u.role.toLowerCase() === 'customer').length}
            </div>
            <div className="text-gray-600 text-sm">Customers</div>
          </div>
        </div>
      </div>
    </div>
  );
}