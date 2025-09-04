import React from 'react'


export default function MetricCard({ title, value, sub }){
return (
<div className="bg-white rounded-lg p-4 shadow-sm">
<div className="text-xs text-gray-500">{title}</div>
<div className="mt-2 text-2xl font-bold">{value}</div>
<div className="text-sm text-gray-500 mt-1">{sub}</div>
</div>
)
}