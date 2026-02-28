import type { AuthUser } from "@/features/auth/types";
import { formatDateES } from "@/utils";
import { FiUser, FiMail, FiCalendar } from "react-icons/fi";
import { USER_STATUS_CONFIG } from "../constants";


export default function ProfileCard({
  email,
  // username,
  first_name,
  last_name,
  birth_date,
  status,
  created_at,
}: AuthUser) {

  const statusConfig = USER_STATUS_CONFIG[status];

  return (
    <div className="card bg-base-100 shadow-xl border border-base-200">
      <div className="card-body">
        
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="avatar">
              <div className="w-28 rounded-full bg-primary/10 flex items-center justify-center">
                <FiUser size={60} className="text-primary" />
              </div>
            </div>
          </div>

          {/* User Info */}
          <div className="flex-1 w-full space-y-3 text-center sm:text-left">
            
            <h2 className="text-xl font-semibold text-base-content">
              {first_name} {last_name}
            </h2>

            <div className="space-y-2 text-base-content">

              <div className="flex items-center justify-center sm:justify-start gap-2">
                <div className={`badge badge-soft ${statusConfig.className}`}>
                  {statusConfig.label}
                </div>
              </div>

              <div className="flex items-center justify-center md:justify-start gap-2">
                <FiMail className="text-primary" />
                <span>{email}</span>
              </div>

              {created_at && (
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <FiCalendar className="text-primary" />
                  <span>Miembro desde {formatDateES(created_at)}</span>
                </div>
              )}

              <div className="divider text-gray-400 mb-0 pb-0"></div>

              <div className="collapse bg-base-100">
                <input type="checkbox" />
                <div className="collapse-title font-semibold text-primary border-l-3">Información personal</div>
                <div className="collapse-content text-base-content/80 text-sm border-l-3 border-primary">
                  <div className="flex items-center gap-4">
                    <div className="font-semibold">Nombres:</div> {first_name}
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="font-semibold">Apellidos:</div> {last_name}
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="font-semibold">Nacido el:</div> {formatDateES(birth_date)}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}