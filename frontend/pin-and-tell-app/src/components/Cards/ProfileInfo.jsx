import React from "react";
import { getInitials } from "../../utils/helpers";

const ProfileInfo = ({ userInfo, onLogout }) => {
  return (
    userInfo && (
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 flex items-center justify-center rounded-full text-white font-medium bg-[var(--color-primary)]">
          {getInitials(userInfo ? userInfo.fullName : "")}
        </div>
        <div className="flex flex-col">
          <p className="text-sm font-semibold text-[var(--color-dark)]">
            {userInfo.fullName || ""}
          </p>
          <button
            className="text-sm text-[var(--color-primary)] hover:text-[var(--color-primary-light)] underline"
            onClick={onLogout}
          >
            Logout
          </button>
        </div>
      </div>
    )
  );
};

export default ProfileInfo;
