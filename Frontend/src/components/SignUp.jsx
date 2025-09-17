import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import Login from "./Login";

const SignUp = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => console.log("SignUp Data:", data);

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="modal modal-open">
        <div className="modal-box relative">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Close */}
            <Link
              to="/"
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
            >
              ✕
            </Link>
            <h3 className="font-bold text-lg mb-4">Sign Up</h3>
            {/* Name */}
            <div>
              <label className="block">Name</label>
              <input
                {...register("fullname", { required: true })}
                type="text"
                placeholder="Enter Your FullName"
                className="w-80 px-3 py-2 border rounded-md outline-none"
              />
              <br />
              {errors.fullname && (
                <span className="text-sm text-red-500">
                  This field is required
                </span>
              )}
            </div>
            {/* Email */}
            <div>
              <label className="block">Email</label>
              <input
                {...register("email", { required: true })}
                type="email"
                placeholder="Enter Your Email"
                className="w-80 px-3 py-2 border rounded-md outline-none"
              />
              <br />
              {errors.email && (
                <span className="text-sm text-red-500">
                  This field is required
                </span>
              )}
            </div>
            {/* Password */}
            <div>
              <label className="block">Password</label>
              <input
                {...register("password", { required: true })}
                type="password"
                placeholder="Enter Your Password"
                className="w-80 px-3 py-2 border rounded-md outline-none"
              />
              <br />
              {errors.password && (
                <span className="text-sm text-red-500">
                  This field is required
                </span>
              )}
            </div>
            {/* Buttons */}
            <div className="flex justify-between items-center mt-6">
              <button
                type="submit"
                className="bg-pink-500 text-white rounded-md px-4 py-2 hover:bg-pink-700 duration-200"
              >
                Sign Up
              </button>
              <div className="text-sm">
                Already have an account?{" "}
                <button
                  type="button"
                  className="underline text-blue-500 cursor-pointer"
                  onClick={() =>
                    document.getElementById("my_modal_3").showModal()
                  }
                >
                  Login
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      {/* Login Modal */}
      <Login />
    </div>
  );
};

export default SignUp;
