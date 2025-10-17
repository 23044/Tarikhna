import React from "react";
import ContributionForm from "../components/ContributionForm";

const ContributionsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ContributionForm />
      </div>
    </div>
  );
};

export default ContributionsPage;
