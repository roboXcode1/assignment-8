"use client";

import { useState } from "react";
import { toast } from "react-toastify";

export default function EnrollButton({ courseTitle }) {
  const [enrolled, setEnrolled] = useState(false);

  const handleEnroll = () => {
    if (enrolled) {
      toast.info(`You are already enrolled in "${courseTitle}".`);
      return;
    }

    setEnrolled(true);
    toast.success(`Successfully enrolled in "${courseTitle}"!`);
  };

  return (
    <button
      type="button"
      onClick={handleEnroll}
      className={`btn rounded-xl border-none text-white ${enrolled ? "bg-emerald-600 hover:bg-emerald-700" : "bg-blue-600 hover:bg-blue-700"}`}
    >
      {enrolled ? "Enrolled" : "Enroll Now"}
    </button>
  );
}
