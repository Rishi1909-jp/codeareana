import React from 'react'


export default function FiltersPanel(){
return (
<aside className="bg-white p-4 rounded-lg shadow-sm">
<h3 className="font-semibold">Filters</h3>
<div className="mt-3 space-y-3">
<select className="w-full border rounded px-3 py-2">
<option>State — All</option>
<option>Maharashtra</option>
<option>Karnataka</option>
</select>
<select className="w-full border rounded px-3 py-2">
<option>Disease — All</option>
<option>Malaria</option>
<option>Flu</option>
</select>
<select className="w-full border rounded px-3 py-2">
<option>Week — This week</option>
<option>Next week</option>
</select>
<button className="w-full py-2 rounded bg-blue-600 text-white">Apply</button>
</div>
</aside>
)
}