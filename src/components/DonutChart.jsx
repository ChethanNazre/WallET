import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Segment A', value: 300, color: '#4898e8' },
  { name: 'Segment B', value: 200, color: '#38d8b8' },
  { name: 'Segment C', value: 300, color: '#e87848' },
  { name: 'Segment D', value: 200, color: '#e5e848' },
];

export default function DonutChart() {
  return (
    <div style={{ position: 'relative', width: '100%', height: 160 }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={42}
            outerRadius={62}
            paddingAngle={3}
            dataKey="value"
            strokeWidth={0}
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      {/* Labels */}
      <div style={{
        position: 'absolute', top: 5, left: '67%',
        fontSize: 11, color: '#4898e8', fontWeight: 600
      }}>300</div>
      <div style={{
        position: 'absolute', top: 5, left: '20%',
        fontSize: 11, color: '#38d8b8', fontWeight: 600
      }}>200</div>
      <div style={{
        position: 'absolute', bottom: 12, left: '19%',
        fontSize: 11, color: '#e85848', fontWeight: 600
      }}>300</div>
      <div style={{
        position: 'absolute', bottom: 13, right: '16%',
        fontSize: 11, color: '#e5e848', fontWeight: 600
      }}>200</div>
    </div>
  );
}