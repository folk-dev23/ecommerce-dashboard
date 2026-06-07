const TopProducts = ({ data }) => {
  return (
    <div className="bg-gray-800 rounded-xl p-6">
      <h2 className="text-white font-semibold mb-4">🏆 Top 5 สินค้าขายดี</h2>
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-gray-400 font-bold w-6">#{index + 1}</span>
              <div>
                <p className="text-white text-sm font-medium">{item.name}</p>
                <p className="text-gray-400 text-xs">{item.category}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-white text-sm font-bold">{item.totalSold} ชิ้น</p>
              <p className="text-gray-400 text-xs">฿{item.totalRevenue?.toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopProducts;