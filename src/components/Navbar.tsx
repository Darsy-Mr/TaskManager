import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, LayoutDashboard, Shield } from 'lucide-react';

export default function Navbar() {
  const { profile, signOut, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          {/* Left Section */}
          <div className="flex items-center gap-4">
            <div className="bg-blue-600 p-2.5 rounded-xl shadow-sm">
              <LayoutDashboard className="w-6 h-6 text-white" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                Task Manager
              </h1>

              {isAdmin && (
                <div className="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-md bg-orange-100 text-orange-700 font-semibold mt-0.5">
                  <Shield className="w-3.5 h-3.5" />
                  Admin
                </div>
              )}
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-5">

            {/* User Info */}
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-900">
                {profile?.username}
              </p>
              <p className="text-xs text-gray-500 capitalize">
                {profile?.role}
              </p>
            </div>

            {/* Sign Out Button */}
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 px-4 py-2.5 
              bg-gray-100 text-gray-700 font-medium rounded-lg 
              hover:bg-gray-200 active:scale-95 transition-all shadow-sm"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>

          </div>
        </div>
      </div>
    </nav>
  );
}
