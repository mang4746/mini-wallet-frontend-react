import { Outlet } from 'react-router-dom'

export default function GuestLayout() {
  return (
    <div className="bg-red-500">
      <Outlet />
    </div>
  )
}