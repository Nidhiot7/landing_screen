import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

function LoginPage() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
      userType: "student",
    },
  });

  const onSubmit = (data) => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser?.email === data.email &&
      storedUser?.password === data.password
    ) {
      navigate("/profile");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="w-[280px] min-h-full bg-[#E7F2EF] flex flex-col">
      {/* Header */}
      <div className="m-[20px]">
        <h2 className="text-[20px] font-bold">
          Sign in to your <br /> PopX account
        </h2>
        <p className="text-[16px] text-gray-800">
          Enter your credentials to access your account.
        </p>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Email */}
        <div className="">
          <Label htmlFor="email" className="font-bold m-[2px] p-[6px]">Email Address</Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            className="p-[5px]"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "Invalid email address",
              },
            })}
          />
          {errors.email && (
            <span className="text-red-500 text-xs">
              {errors.email.message}
            </span>
          )}
        </div>

        {/* Password */}
        <div className="flex flex-col">
          <Label htmlFor="password" className="font-bold m-[2px] p-[6px]">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="Enter your password"
            className="p-[4px] mb-[6px]"
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "Minimum 6 characters" },
            })}
          />
          {errors.password && (
            <span className="text-red-500 text-xs mt-1">
              {errors.password.message}
            </span>
          )}
        </div>

        {/* Submit */}
        <Button
          type="submit"
          disabled={!isValid}
          className="bg-[#6C2EFF] font-bold text-white-800 w-full m-[4px] p-[6px] rounded-[2px] "
        >
          Login
        </Button>
      </form>
    </div>
     </div>
  );
}

export default LoginPage;
