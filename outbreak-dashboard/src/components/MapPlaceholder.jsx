import React from 'react'


export default function MapPlaceholder(){
return (
<div className="h-64 flex items-center justify-center text-gray-400 border-dashed border-2 border-gray-200 rounded">
<div className="text-center">
<div className="font-medium">Interactive map (Leaflet) goes here</div>
<div className="text-xs mt-2">Color-coded districts, hover tooltips</div>
</div>
</div>
)
}