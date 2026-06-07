import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const DailyOrdersChart = ({ data }) => {
  const formatted = data.map((item) => ({
    day: `${item._id.day}/${item._id.month}`,
    orders: item.orders,
  }));

  return (
    <div className="bg-gray-800 rounded-xl p-6">
      <h2 className="text-white font-semibold mb-4">📊 ออเดอร์รายวัน</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={formatted}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="day" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip
            contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }}
            labelStyle={{ color: '#F9FAFB' }}
            formatter={(value) => [value, 'ออเดอร์']}
          />
          <Bar dataKey="orders" fill="#10B981" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DailyOrdersChart;