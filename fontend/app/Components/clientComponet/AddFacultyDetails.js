"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";

const AddFacultyDetails = () => {
  const [showAddFaculty, setShowAddFaculty] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <div className="main-container">
      <div className="sub-container">
        {showAddFaculty ? (
          <div className="flex justify-center">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className=" flex flex-col gap-5 border border-2 border-white bg-zinc-600 w-[30rem] rounded-md p-5"
            >
              <div className="flex flex-col gap-1">
                <div className="flex gap-5">
                  <label htmlFor="name">Enter Name :-</label>
                  <input
                    type="text"
                    id="name"
                    {...register("name", {
                      required: "Name is required..",
                    })}
                    placeholder="Faculty Name"
                    className="outline-none border border-1 border-white/50 text-white placeholder:p-1 rounded-md"
                  />
                </div>

                {errors.name && (
                  <p className="text-red-500">{errors.name.message}</p>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex gap-5">
                  <label htmlFor="department">Select Department :-</label>
                  <select
                    {...register("department", {
                      required: "Plz select the department",
                    })}
                    id="department"
                    className="bg-salte-50 outline-none"
                  >
                    <option value="mca" className="bg-red-500">
                      MCA
                    </option>
                    <option value="bca" className="bg-red-500">
                      BCA
                    </option>
                    <option value="btech" className="bg-red-500">
                      BTECH
                    </option>
                    <option value="phd" className="bg-red-500">
                      PHD
                    </option>
                  </select>
                </div>
                {errors.department && (
                  <p className="text-red-500">{errors.name.message}</p>
                )}
              </div>
              <div>
                <div className="flex gap-5">
                  <label htmlFor="email">Email id :-</label>
                  <input
                    type="text"
                    id="email"
                    {...register("email", {
                      required: "Email is required..",
                      pattern: {
                        value:
                          /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
                        message:
                          "Invalid email id! plz follow the pattern /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/",
                      },
                    })}
                    placeholder="Faculty Email id"
                    className="outline-none border border-1 border-white/50 text-white placeholder:p-1 rounded-md"
                  />
                </div>
                {errors.email && (
                  <p className="text-red-500">{errors.email.message}</p>
                )}
              </div>
              <button type="submit" className="bg-blue-500 p-2 font-semibold text-xl cursor-pointer">Add</button>
            </form>
          </div>
        ) : (
          <div className="flex justify-center my-5">
            <button
              className="bg-green-500 text-xl p-2 rounded-md"
              onClick={() => setShowAddFaculty(true)}
            >
              Add Faculty
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddFacultyDetails;
