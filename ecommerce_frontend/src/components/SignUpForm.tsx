"use client";

import Link from "next/link";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";

interface SignupFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export default function SignupForm() {

  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormData>();

  const password = watch("password");

  const onSubmit = async (data: SignupFormData) => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/signup`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            password: data.password,
          }),
        }
      );

      const result = await response.text();

      if (!response.ok) {
        throw new Error(result || "Signup failed");
      }

      router.push("/login");

      console.log("Signup successful:", result);

    } catch (error) {
      console.error("Signup error:", error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
    >

      {/* First Name */}
      <div>
        <label>First Name</label>

        <input
          {...register("firstName", {
            required: "First name is required",
          })}
          placeholder="John"
          className="w-full border rounded-lg mt-2 p-3"
        />

        {errors.firstName && (
          <p className="text-red-500 text-sm mt-1">
            {errors.firstName.message}
          </p>
        )}
      </div>

      {/* Last Name */}
      <div>
        <label>Last Name</label>

        <input
          {...register("lastName", {
            required: "Last name is required",
          })}
          placeholder="Doe"
          className="w-full border rounded-lg mt-2 p-3"
        />

        {errors.lastName && (
          <p className="text-red-500 text-sm mt-1">
            {errors.lastName.message}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label>Email</label>

        <input
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email",
            },
          })}
          type="email"
          placeholder="john@gmail.com"
          className="w-full border rounded-lg mt-2 p-3"
        />

        {errors.email && (
          <p className="text-red-500 text-sm mt-1">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Password */}
      <div>
        <label>Password</label>

        <input
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password must be at least 8 characters",
            },
          })}
          type="password"
          className="w-full border rounded-lg mt-2 p-3"
        />

        {errors.password && (
          <p className="text-red-500 text-sm mt-1">
            {errors.password.message}
          </p>
        )}
      </div>

      {/* Confirm Password */}
      <div>
        <label>Confirm Password</label>

        <input
          {...register("confirmPassword", {
            required: "Please confirm your password",
            validate: (value) =>
              value === password || "Passwords do not match",
          })}
          type="password"
          className="w-full border rounded-lg mt-2 p-3"
        />

        {errors.confirmPassword && (
          <p className="text-red-500 text-sm mt-1">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white py-3 rounded-lg"
      >
        {isSubmitting ? "Creating Account..." : "Create Account"}
      </button>

      <p className="text-center text-gray-500">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-blue-600 font-semibold"
        >
          Login
        </Link>
      </p>

    </form>
  );
}