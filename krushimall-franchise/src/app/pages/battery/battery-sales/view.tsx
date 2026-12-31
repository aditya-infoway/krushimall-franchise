// src/app/pages/tyre/tyre-sales/view.tsx
import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

const BatterySalesView: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  return (
    <div className="min-h-screen bg-gray-50 p-6 dark:bg-gray-900">
      <button
        onClick={() => navigate("/battery/battery-sales")}
        className="bg-primary-500 hover:bg-primary-600 inline-flex items-center rounded-lg px-4 py-2 text-sm font-semibold text-white"
      >
        <ArrowLeftIcon className="mr-1.5 size-4" /> Back
      </button>
      <h1 className="mt-4 text-xl font-bold text-gray-800 dark:text-gray-100">
        Tyre Sales View — ID: {id}
      </h1>
    </div>
  );
};

export default BatterySalesView;
