import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import RevenueChart from '../components/RevenueChart';
import CategoryChart from '../components/CategoryChart';
import DailyOrdersChart from '../components/DailyOrdersChart';
import TopProducts from '../components/TopProducts';
import RecentOrders from '../components/RecentOrders';
import api from '../api/axios';

const Dashboard = () => {
  const [overview, setOverview] = useState(null);
  const [revenue, setRevenue] = useState([]);
  const [categories, setCategories] = useState([]);
  const [dailyOrders, setDailyOrders] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [overviewRes, revenueRes, categoriesRes, dailyRes, topRes, recentRes] =
          await Promise.all([
            api.get('/api/dashboard/overview'),
            api.get('/api/dashboard/revenue'),
            api.get('/api/dashboard/categories'),
            api.get('/api/dashboard/orders-daily'),
            api.get('/api/dashboard/top-products'),
            api.get('/api/dashboard/recent-orders'),
          ]);
        setOverview(overviewRes.data);
        setRevenue(revenueRes.data);
        setCategories(categoriesRes.data);
        setDailyOrders(dailyRes.data);
        setTopProducts(topRes.data);
        setRecentOrders(recentRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="text-white text-center mt-20">กำลังโหลด...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <h1 className="text-2xl font-bold text-white mb-8">📊 Dashboard</h1>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gray-800 rounded-xl p-6">
          <p className="text-gray-400 text-sm">รายได้ทั้งหมด</p>
          <p className="text-white text-2xl font-bold mt-2">
            ฿{overview?.revenue?.toLocaleString()}
          </p>
        </div>
        <div className="bg-gray-800 rounded-xl p-6">
          <p className="text-gray-400 text-sm">ออเดอร์ทั้งหมด</p>
          <p className="text-white text-2xl font-bold mt-2">
            {overview?.orders?.toLocaleString()}
          </p>
        </div>
        <div className="bg-gray-800 rounded-xl p-6">
          <p className="text-gray-400 text-sm">ลูกค้าทั้งหมด</p>
          <p className="text-white text-2xl font-bold mt-2">
            {overview?.customers?.toLocaleString()}
          </p>
        </div>
        <div className="bg-gray-800 rounded-xl p-6">
          <p className="text-gray-400 text-sm">สินค้าทั้งหมด</p>
          <p className="text-white text-2xl font-bold mt-2">
            {overview?.products?.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <RevenueChart data={revenue} />
        <CategoryChart data={categories} />
      </div>

      {/* Charts Row 2 */}
      <div className="mb-8">
        <DailyOrdersChart data={dailyOrders} />
      </div>

      {/* Top Products + Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <TopProducts data={topProducts} />
        </div>
        <div className="lg:col-span-2">
          <RecentOrders data={recentOrders} />
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;