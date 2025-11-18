export default function StatsDisplay() {
  const stats = [
    { value: '3', label: 'DATASETS' },
    { value: '2', label: 'RESEARCHERS' },
    { value: '100%', label: 'PRIVATE' }
  ];

  return (
    <div className="flex gap-2.5 mt-4">
      {stats.map((stat) => (
        <div key={stat.label} className="flex-1 bg-[#edf2f7] p-3 rounded-lg text-center">
          <div className="text-xl font-bold text-[#667eea]">{stat.value}</div>
          <div className="text-[11px] text-[#718096] mt-1">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
