import axios from "axios";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

interface UserFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  age: number;
  birthDate: string;
}

export default function UserDatailsForm({
  title,
  btnText,
  defaultValues,
  userId,
  readOnlyMode = false,
}: {
  title: string;
  btnText?: string;
  defaultValues?: UserFormData;
  userId?: string;
  readOnlyMode?: boolean;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<UserFormData>({
    defaultValues: defaultValues || {},
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    }
  }, [defaultValues, reset]);

  const onSubmit = async (data: UserFormData) => {
    if (readOnlyMode) return; // منع أي submit لو في وضع العرض فقط

    try {
      if (userId) {
        await axios.put(`https://dummyjson.com/users/${userId}`, data);
        toast.success("User updated successfully!");
      } else {
        await axios.post("https://dummyjson.com/users/add", data);
        toast.success("User added successfully!");
      }
      navigate("/dashboard/users");
    } catch (error) {
      console.error(error);
      toast.error("Operation failed!");
    }
  };

  return (
    <>
      <div className="mx-6 my-4">
        <h3 className="font-bold text-3xl">{title}</h3>
      </div>
      <hr className="text-gray-300" />

      <div className="bg-white p-6 m-auto my-20 sm:p-8 rounded-2xl shadow-lg md:w-[70%]">
        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* First Name */}
            <div className="space-y-2">
              <label className="block text-sm text-start font-semibold text-gray-700 p-1">
                First Name
              </label>
              <input
                type="text"
                readOnly={readOnlyMode}
                className={`w-full px-4 py-3 border border-gray-200 rounded-lg transition-all ${readOnlyMode
                  ? "bg-gray-100 cursor-not-allowed"
                  : "focus:ring-2 focus:ring-[#F28123] focus:border-transparent"
                  }`}
                placeholder="Enter your First Name"
                {...register("firstName", {
                  required: "First name is required!",
                })}
              />
              {errors.firstName && !readOnlyMode && (
                <span className="text-red-500">{errors.firstName.message}</span>
              )}
            </div>

            {/* Last Name */}
            <div className="space-y-2">
              <label className="block text-sm text-start font-semibold text-gray-700 p-1">
                Last Name
              </label>
              <input
                type="text"
                readOnly={readOnlyMode}
                className={`w-full px-4 py-3 border border-gray-200 rounded-lg transition-all ${readOnlyMode
                  ? "bg-gray-100 cursor-not-allowed"
                  : "focus:ring-2 focus:ring-[#F28123] focus:border-transparent"
                  }`}
                placeholder="Enter your Last Name"
                {...register("lastName", {
                  required: "Last name is required!",
                })}
              />
              {errors.lastName && !readOnlyMode && (
                <span className="text-red-500">{errors.lastName.message}</span>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="block text-sm text-start font-semibold text-gray-700 p-1">
                Email Address
              </label>
              <input
                type="email"
                readOnly={readOnlyMode}
                className={`w-full px-4 py-3 border border-gray-200 rounded-lg transition-all ${readOnlyMode
                  ? "bg-gray-100 cursor-not-allowed"
                  : "focus:ring-2 focus:ring-[#F28123] focus:border-transparent"
                  }`}
                placeholder="john@example.com"
                {...register("email", { required: "Email is required!" })}
              />
              {errors.email && !readOnlyMode && (
                <span className="text-red-500">{errors.email.message}</span>
              )}
            </div>

            {/* Age */}
            <div className="space-y-2">
              <label className="block text-sm text-start font-semibold text-gray-700 p-1">
                Age
              </label>
              <input
                type="number"
                readOnly={readOnlyMode}
                className={`w-full px-4 py-3 border border-gray-200 rounded-lg transition-all ${readOnlyMode
                  ? "bg-gray-100 cursor-not-allowed"
                  : "focus:ring-2 focus:ring-[#F28123] focus:border-transparent"
                  }`}
                placeholder="Enter your Age"
                {...register("age", { required: "Age is required!" })}
              />
              {errors.age && !readOnlyMode && (
                <span className="text-red-500">{errors.age.message}</span>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="block text-sm text-start font-semibold text-gray-700 p-1">
                Phone
              </label>
              <input
                type="tel"
                readOnly={readOnlyMode}
                className={`w-full px-4 py-3 border border-gray-200 rounded-lg transition-all ${readOnlyMode
                  ? "bg-gray-100 cursor-not-allowed"
                  : "focus:ring-2 focus:ring-[#F28123] focus:border-transparent"
                  }`}
                placeholder="+123 456 7890"
                {...register("phone", { required: "Phone is required!" })}
              />
              {errors.phone && !readOnlyMode && (
                <span className="text-red-500">{errors.phone.message}</span>
              )}
            </div>

            {/* Birth Date */}
            <div className="space-y-2">
              <label className="block text-sm text-start font-semibold text-gray-700 p-1">
                Birth Date
              </label>
              <input
                type="text"
                readOnly={readOnlyMode}
                placeholder="Enter your Birth Date"
                className={`w-full px-4 py-3 border border-gray-200 rounded-lg transition-all ${readOnlyMode
                  ? "bg-gray-100 cursor-not-allowed"
                  : "focus:ring-2 focus:ring-[#F28123] focus:border-transparent"
                  }`}
                {...register("birthDate", {
                  required: "Birth date is required!",
                })}
              />
              {errors.birthDate && !readOnlyMode && (
                <span className="text-red-500">{errors.birthDate.message}</span>
              )}
            </div>
          </div>

          {/* Submit Button */}
          {!readOnlyMode && (
            <div className="m-auto text-center">
              <button
                type="submit"
                className="w-1/2 m-auto bg-amber-400 text-white my-4 py-3 px-6 rounded-lg font-semibold hover:bg-amber-500 transition-colors cursor-pointer"
              >
                {btnText}
              </button>
            </div>
          )}
        </form>
      </div>
    </>
  );
}
