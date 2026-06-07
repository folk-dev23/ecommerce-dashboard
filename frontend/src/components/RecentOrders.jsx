const STATUS_COLOR = {
  completed: 'bg-green-500',
  pending: 'bg-yellow-500',
  processing: 'bg-blue-500',
  cancelled: 'bg-red-500',
};

const STATUS_LABEL = {
  completed: 'สำเร็จ',
  pending: 'รอดำเนินการ',
  processing: 'กำลังดำเนินการ',
  cancelled: 'ยกเลิก',
};

const RecentOrders = ({ data }) => {
  return (
    <div className="bg-gray-800 rounded-xl p-6">
      <h2 className="text-white font-semibold mb-4">🧾 ออเดอร์ล่าสุด</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-400 border-b border-gray-700">
              <th className="text-left py-3 px-2">ลูกค้า</th>
              <th className="text-left py-3 px-2">สินค้า</th>
              <th className="text-left py-3 px-2">จำนวน</th>
              <th className="text-left py-3 px-2">ยอดรวม</th>
              <th className="text-left py-3 px-2">สถานะ</th>
              <th className="text-left py-3 px-2">วันที่</th>
            </tr>
          </thead>
          <tbody>
            {data.map((order) => (
              <tr key={order._id} className="border-b border-gray-700 hover:bg-gray-700 transition">
                <td className="py-3 px-2 text-white">{order.customer}</td>
                <td className="py-3 px-2 text-gray-300">{order.product?.name}</td>
                <td className="py-3 px-2 text-gray-300">{order.quantity}</td>
                <td className="py-3 px-2 text-white font-medium">
                  ฿{order.total?.toLocaleString()}
                </td>
                <td className="py-3 px-2">
                  <span className={`${STATUS_COLOR[order.status]} text-white text-xs px-2 py-1 rounded-full`}>
                    {STATUS_LABEL[order.status]}
                  </span>
                </td>
                <td className="py-3 px-2 text-gray-400">
                  {new Date(order.createdAt).toLocaleDateString('th-TH')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentOrders;