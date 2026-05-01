import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Area, AreaChart,
} from 'recharts'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-dark-850 border border-white/10 rounded-xl p-3 text-xs shadow-xl">
      <p className="text-gray-400 mb-1">{label}</p>
      <p className="font-semibold text-white">₹{Number(payload[0].value).toLocaleString('en-IN')}</p>
    </div>
  )
}

export default function SpendingTrendChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="#6c63ff" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#6c63ff" stopOpacity={0}   />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
        <XAxis dataKey="label" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v >= 1000 ? (v/1000)+'k' : v}`} />
        <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(108,99,255,0.3)' }} />
        <Area
          type="monotone"
          dataKey="expense"
          stroke="#6c63ff"
          strokeWidth={2.5}
          fill="url(#trendGrad)"
          dot={{ fill: '#6c63ff', r: 4, strokeWidth: 0 }}
          activeDot={{ r: 5, fill: '#6c63ff' }}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
