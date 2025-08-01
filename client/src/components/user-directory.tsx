import { useState, useEffect } from "react";
import { ref, onValue, off } from "firebase/database";
import { database } from "@/lib/firebase";
import { User } from "@shared/schema";
import { Button } from "@/components/ui/button";

export function UserDirectory() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const usersRef = ref(database, 'users');
    
    const unsubscribe = onValue(usersRef, (snapshot) => {
      if (snapshot.exists()) {
        const usersData = snapshot.val();
        const usersArray = Object.keys(usersData).map(key => ({
          id: key,
          ...usersData[key]
        }));
        
        // Show only first 3 users for the sidebar
        setUsers(usersArray.slice(0, 3));
      } else {
        setUsers([]);
      }
      setLoading(false);
    });

    return () => {
      off(usersRef, 'value', unsubscribe);
    };
  }, []);

  const getProfileGradient = (username: string) => {
    const gradients = [
      "from-blue-500 to-purple-500",
      "from-green-500 to-teal-500", 
      "from-pink-500 to-red-500",
      "from-yellow-500 to-orange-500",
      "from-purple-500 to-pink-500",
      "from-indigo-500 to-blue-500",
    ];
    
    const index = username.length % gradients.length;
    return gradients[index];
  };

  const getRandomStatus = () => {
    const statuses = ["Online now", "Active 5m ago", "Active 1h ago", "Active 2h ago"];
    return statuses[Math.floor(Math.random() * statuses.length)];
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Community Members</h3>
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse" />
              <div className="flex-1">
                <div className="h-4 bg-gray-200 rounded animate-pulse mb-1" />
                <div className="h-3 bg-gray-200 rounded animate-pulse w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Community Members</h3>
        <button className="text-primary text-sm hover:underline">View All</button>
      </div>
      
      <div className="space-y-3">
        {users.length === 0 ? (
          <p className="text-gray-500 text-sm">No other members yet.</p>
        ) : (
          users.map(user => (
            <div key={user.id} className="flex items-center space-x-3">
              <div className={`w-10 h-10 bg-gradient-to-br ${getProfileGradient(user.username)} rounded-full flex items-center justify-center`}>
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"/>
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 text-sm">{user.username}</h4>
                <p className="text-gray-600 text-xs">{getRandomStatus()}</p>
              </div>
              <Button
                size="sm"
                variant="ghost"
                className="text-primary text-sm hover:underline h-auto p-0"
              >
                Connect
              </Button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
