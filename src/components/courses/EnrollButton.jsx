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
      className={`btn ${enrolled ? "btn-success text-white" : "btn-primary"}`}
    >
      {enrolled ? "Enrolled" : "Enroll Now"}
    </button>
  );
}
