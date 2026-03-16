import { DollarSign, ShoppingCart, Users, Package, ArrowUpRight } from 'lucide-react';
import StatCard from '../components/StatCard';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

const data = [
    { name: 'Jan', sales: 4000 },
    { name: 'Feb', sales: 3000 },
    { name: 'Mar', sales: 5000 },
    { name: 'Apr', sales: 4500 },
    { name: 'May', sales: 6000 },
    { name: 'Jun', sales: 5500 },
    { name: 'Jul', sales: 7000 },
];

const recentOrders = [
    { id: '#ORD-001', customer: 'John Doe', product: 'Wireless Earbuds', amount: '$129.00', status: 'Delivered' },
    { id: '#ORD-002', customer: 'Jane Smith', product: 'MacBook Air M2', amount: '$999.00', status: 'Processing' },
    { id: '#ORD-003', customer: 'Robert Brown', product: 'iPhone 15 Pro', amount: '$1099.00', status: 'Shipped' },
    { id: '#ORD-004', customer: 'Sarah Wilson', product: 'Mechanical Keyboard', amount: '$159.00', status: 'Pending' },
];

const Dashboard = () => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
                <p className="text-gray-500 dark:text-gray-400">Welcome back! Here's what's happening with your store today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Revenue"
                    value="$128,430"
                    trend={12.5}
                    icon={DollarSign}
                    color="blue"
                />
                <StatCard
                    title="Total Orders"
                    value="4,320"
                    trend={8.2}
                    icon={ShoppingCart}
                    color="green"
                />
                <StatCard
                    title="Total Customers"
                    value="12,450"
                    trend={-2.4}
                    icon={Users}
                    color="purple"
                />
                <StatCard
                    title="Total Products"
                    value="850"
                    trend={5.7}
                    icon={Package}
                    color="red"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Sales Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 dark:bg-gray-900 dark:border-gray-800">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Revenue Analysis</h3>
                        <select className="bg-gray-50 border border-gray-200 text-sm rounded-lg p-2 dark:bg-gray-800 dark:border-gray-700 dark:text-white outline-none">
                            <option>Last 7 Days</option>
                            <option>Last 30 Days</option>
                            <option>This Year</option>
                        </select>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#9ca3af' }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#9ca3af' }}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="sales"
                                    stroke="#3b82f6"
                                    strokeWidth={2}
                                    fillOpacity={1}
                                    fill="url(#colorSales)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Orders Overview */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 dark:bg-gray-900 dark:border-gray-800">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Orders</h3>
                        <button className="text-blue-600 text-sm font-medium hover:text-blue-700 flex items-center">
                            View All <ArrowUpRight className="w-4 h-4 ml-1" />
                        </button>
                    </div>
                    <div className="space-y-6">
                        {recentOrders.map((order) => (
                            <div key={order.id} className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{order.product}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{order.customer} • {order.id}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-gray-900 dark:text-white">{order.amount}</p>
                                    <p className={`text-[10px] font-bold uppercase tracking-wider ${order.status === 'Delivered' ? 'text-green-500' :
                                            order.status === 'Processing' ? 'text-blue-500' :
                                                order.status === 'Shipped' ? 'text-purple-500' : 'text-orange-500'
                                        }`}>
                                        {order.status}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
