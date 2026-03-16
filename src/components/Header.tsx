import { Bell, Search, User } from 'lucide-react';

const Header = () => {
    return (
        <header className="fixed top-0 right-0 left-0 h-16 bg-white/80 backdrop-blur-md border-b border-gray-200 z-10 dark:bg-gray-900/80 dark:border-gray-800 transition-colors">
            <div className="h-full px-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-4 py-1.5 bg-gray-100 rounded-lg dark:bg-gray-800 transition-colors">
                        <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">BM Stores</span>
                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Stores</span>
                    </div>

                    <div className="hidden md:flex items-center ml-8 relative group">
                        <Search className="w-4 h-4 absolute left-3 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search anything..."
                            className="bg-gray-50 border border-gray-200 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-80 pl-10 p-2 dark:bg-gray-800 dark:border-gray-700 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 outline-none transition-all"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button className="relative p-2 text-gray-400 hover:bg-gray-100 rounded-full dark:hover:bg-gray-800 transition-all">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 border-2 border-white dark:border-gray-900 rounded-full"></span>
                    </button>

                    <div className="h-8 w-px bg-gray-200 dark:bg-gray-800 mx-2"></div>

                    <button className="flex items-center gap-3 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold dark:bg-blue-900/40 dark:text-blue-400">
                            <User className="w-5 h-5" />
                        </div>
                        <div className="hidden md:block text-left mr-2">
                            <p className="text-sm font-medium text-gray-700 dark:text-gray-200">Admin User</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Store Manager</p>
                        </div>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
