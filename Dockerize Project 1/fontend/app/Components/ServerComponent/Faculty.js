import React from "react";
import AddFacultyDetails from "../clientComponet/AddFacultyDetails";
import ShowFacultyDetails from "../clientComponet/ShowFacultyDetails";

const Faculty = () => {
  return (
    <div className="main-container">
      <h1 className="text-3xl font-semibold text-center text-red-500 my-5">
        Faculty Details
      </h1>
      <div>
        <AddFacultyDetails />
        <ShowFacultyDetails />
      </div>
    </div>
  );
};

export default Faculty;
