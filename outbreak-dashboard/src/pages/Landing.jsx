import React from 'react'
import { Link } from 'react-router-dom'


export default function Landing(){
return (
<div className="container-max mx-auto mt-10">
<section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
<div>
<h1 className="text-4xl font-extrabold">🌍 AI-powered Disease Outbreak Prediction</h1>
<p className="mt-4 text-gray-600">A demo dashboard built for hackathons — clean UI, interactive charts, and maps to visualize predicted risk across regions.</p>
<div className="mt-6 flex gap-3">
<Link to="/dashboard" className="px-5 py-3 rounded-md bg-blue-600 text-white font-semibold">Get Started</Link>
<a href="#features" className="px-5 py-3 rounded-md border">Features</a>
</div>
</div>
<div className="rounded-lg border p-6 bg-white shadow-md">
<h3 className="font-semibold">What you get</h3>
<ul className="mt-4 space-y-2 text-gray-600">
<li>Responsive dashboard layout</li>
<li>Metric cards and charts placeholders</li>
<li>Map placeholder (Leaflet)</li>
<li>Animations (Framer Motion)</li>
</ul>
</div>
</section>
</div>
)
}