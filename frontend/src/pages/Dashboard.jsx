import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import api from '../api/axios';

const Dashboard = () => {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const res = await api.get('/api/dashboard/overview');
        setOverview(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOverview();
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
    </Layout>
  );
};

export default Dashboard;