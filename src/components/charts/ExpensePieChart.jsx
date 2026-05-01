import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { CHART_COLORS } from '../../constants'
import { EmptyState } from '../common/UI'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const { name, value } = payload[0]
  return (
    <div className="bg-dark-850 border border-white/10 rounded-xl p-3 text-xs shadow-xl">
      <p className="font-medium text-white">{name}</p>
      <p className="text-gray-400 mt-1">₹{Number(value).toLocaleString('en-IN')}</p>
    </div>
  )
}

export default function ExpensePieChart({ data }) {
  if (!data?.length) return <EmptyState icon="🥧" title="No expense data yet" />

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          dataKey="total"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius="55%"
          outerRadius="80%"
          paddingAngle={3}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          iconType="circle"
          iconSize={8}
          wrapperStyle={{ fontSize: 11, color: '#6b7280' }}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}
