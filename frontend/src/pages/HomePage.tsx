import React from 'react'

const HomePage: React.FC = () => {
  return (
    <div className="page">
      <h1>Welcome to MyApp</h1>
      <p>React + NestJS Monorepo</p>
      <a href="/users">View Users →</a>
    </div>
  )
}

export default HomePage
