import type { User } from '../../types';

interface UserProfileProps {
  user: User;
}

const UserProfile : React.FC<UserProfileProps> = ({user}) =>  {
    return(
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-start space-x-4">
                 {/* Avatar */}
                <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-gray-100">
                    <img 
                        src={user.avatar}
                        alt={user.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                        // Fallback to a default avatar if image fails to load
                        const target = e.target as HTMLImageElement; // help TypeScript understand the type
                        target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=3b82f6&color=fff&size=64`;
                        }}
                        // from ui-avatars.com
                    />
                </div>
                
                {/* User Information */}
                <div className="flex-1 min-w-0">
                    <h2 className="text-xl font-semibold text-gray-900 mb-1 truncate">
                        {user.name}
                    </h2>
                    <div className="space-y-1">
                        <p className="text-gray-600 text-sm truncate" title={user.email}>
                        {user.email}
                        </p>
                        <p className="text-gray-600 text-sm">
                        {user.phone}
                        </p>
                        <p className="text-gray-500 text-sm flex items-center">
                        <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                        {user.location}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )

}

export default UserProfile;