import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

function SignUpPage() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      password: "",
      company: "",
      agency: "no",
    },
  });

  const onSubmit = (data) => {
    localStorage.setItem("user", JSON.stringify(data));
    navigate("/profile");
  };

  return (
    <div className="flex bg-[#E7F2EF] flex-col items-center justify-center min-h-[500px]">
      <div className="w-[280px]">
        <h2 className="text-xl font-bold">
          Create your <br /> PopX account
        </h2>
        <p className="text-sm text-gray-600">
          Enter your details to sign up.
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Full Name */}
          <div className="">
            <Label htmlFor="fullName" className="font-bold m-[2px] p-[6px]">Full Name</Label>
            <Input
              id="fullName"
              placeholder="Enter your full name"
              className="p-[5px]"
              {...register("fullName", { required: "Full name is required" })}
            />
            {errors.fullName && <span className="text-red-500 text-xs mt-1">{errors.fullName.message}</span>}
          </div>

          {/* Phone */}
          <div className="">
            <Label htmlFor="phone" className="font-bold m-[2px] p-[6px]">Phone Number</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="Enter your phone number"
              className="p-[5px]"
              {...register("phone", {
                required: "Phone number is required",
                minLength: { value: 10, message: "Must be 10 digits" },
                maxLength: { value: 10, message: "Must be 10 digits" },
                pattern: { value: /^[0-9]+$/, message: "Only numbers allowed" },
              })}
            />
            {errors.phone && <span className="text-red-500 text-xs mt-1">{errors.phone.message}</span>}
          </div>

          {/* Email */}
          <div>
            <Label htmlFor="email" className="font-bold m-[2px] p-[6px]">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              className="p-[5px]"
              {...register("email", {
                required: "Email is required",
                pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email address" },
              })}
            />
            {errors.email && <span className="text-red-500 text-xs mt-1">{errors.email.message}</span>}
          </div>

          {/* Password */}
          <div className="">
            <Label htmlFor="password" className="font-bold m-[2px] p-[6px]">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              className="p-[5px]"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Minimum 6 characters" },
              })}
            />
            {errors.password && <span className="text-red-500 text-xs mt-1">{errors.password.message}</span>}
          </div>

          {/* Company */}
          <div className="">
            <Label htmlFor="company" className="font-bold m-[2px] p-[6px]">Company Name</Label>
            <Input
              id="company"
              placeholder="Enter company name"
              className="p-[5px]"
              {...register("company", { required: "Company name is required" })}
            />
            {errors.company && <span className="text-red-500 text-xs mt-1">{errors.company.message}</span>}
          </div>

          {/* Agency Radio Group */}
          <div className="">
            <Label className="font-bold m-[2px] p-[6px]">Are you an Agency?</Label>
            <RadioGroup
              value={watch("agency")}
              onValueChange={(value) => setValue("agency", value)}
              className="flex gap-4 mt-1"
            >
              <div className="flex items-center gap-2">
                <RadioGroupItem value="yes" id="yes" className="text-xs"/>
                <Label htmlFor="yes">Yes</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="no" id="no" className="text-xs"/>
                <Label htmlFor="no">No</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            disabled={!isValid}
            className="bg-[#6C2EFF] font-bold text-white-800 w-full m-[4px] p-[6px] rounded-[2px] "
          >
            Create Account
          </Button>
        </form>
      </div>
    </div>
  );
}

export default SignUpPage;
