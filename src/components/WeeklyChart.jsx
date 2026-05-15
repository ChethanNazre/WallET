import {
  AreaChart, Area, XAxis, ResponsiveContainer, Tooltip
} from 'recharts';

const data = [
  { date: 'AUG 21', a: 20, b: 30 },
  { date: 'AUG 22', a: 40, b: 50 },
  { date: 'AUG 23', a: 30, b: 60 },
  { date: 'AUG 24', a: 70, b: 90 },
  { date: 'AUG 25', a: 50, b: 70 },
  { date: 'AUG 26', a: 45, b: 65 },
];

export default function WeeklyChart() {
  return (
    <div style={{ width: '100%', height: 140 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="areaGold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#d4a832" stopOpacity={0.6} />
              <stop offset="95%" stopColor="#d4a832" stopOpacity={0.05} />
            </linearGradient>
            <linearGradient id="areaGray" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6a6a6a" stopOpacity={0.5} />
              <stop offset="95%" stopColor="#6a6a6a" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="date"
            tick={({ x, y, payload }) => (
              <text
                x={x} y={y + 12}
                textAnchor="middle"
                fontSize={10}
                fill={payload.value === 'AUG 24' ? '#f0c84a' : '#6a6a6a'}
                fontWeight={payload.value === 'AUG 24' ? 700 : 400}
              >
                {payload.value}
              </text>
            )}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: '#323232',
              border: 'none',
              borderRadius: 8,
              fontSize: 12,
              color: '#fff',
            }}
          />
          <Area
            type="monotone"
            dataKey="a"
            stroke="#888"
            strokeWidth={1.5}
            fill="url(#areaGray)"
          />
          <Area
            type="monotone"
            dataKey="b"
            stroke="#d4a832"
            strokeWidth={2}
            fill="url(#areaGold)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}