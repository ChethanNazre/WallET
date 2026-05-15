import {
  LineChart, Line, XAxis, ResponsiveContainer, Tooltip
} from 'recharts';

const data = [
  { day: 'MON', value: 40 },
  { day: 'TUE', value: 80 },
  { day: 'WED', value: 35 },
  { day: 'THU', value: 70 },
  { day: 'FRI', value: 45 },
  { day: 'SAT', value: 60 },
];

export default function SpendingChart() {
  return (
    <div style={{ width: '100%', height: 120 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis
            dataKey="day"
            tick={({ x, y, payload }) => (
              <text
                x={x} y={y + 12}
                textAnchor="middle"
                fontSize={10}
                fill={payload.value === 'THU' ? '#f0c84a' : '#6a6a6a'}
                fontWeight={payload.value === 'THU' ? 700 : 400}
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
            cursor={false}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#f0c84a"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: '#f0c84a' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}