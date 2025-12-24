import React, { useState } from "react";
import { Button } from "../components/Button";
import { InputField } from "../components/InputField";
import { RadioInput } from "../components/RadioInput";

export const Signup = () => {
  const [isAgency, setIsAgency] = useState("yes");
  return (
    <section className="bg-background h-full">
      <form className="flex flex-col justify-start h-full gap-4 px-6 py-10">
        <div className="flex flex-col gap-2">
          <h1 className="text-[28px] font-bold leading-none text-neutral-900">
            Create your <br />
            Popx account
          </h1>
        </div>
        <div className="flex flex-col h-full justify-between">
          <div className="flex flex-col gap-4 mt-4">
            <InputField
              label="Full Name*"
              placeholder="Enter Full Name"
              type="name"
              required
            />

            <InputField
              label="Phone Number*"
              placeholder="Phone Number"
              type="Phone"
              required
            />

            <InputField
              label="Email Address*"
              placeholder="Enter email Address"
              type="email"
              required
            />

            <InputField
              label="Password*"
              placeholder="Enter password"
              type="password"
              required
            />

            <InputField
              label="Company name"
              placeholder="Enter company name"
              type="company"
            />

            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold text-neutral-900">
                Are you an Agency? <span className="text-brand-primary">*</span>
              </p>
              <div className="flex gap-6">
                <RadioInput
                  label="Yes"
                  name="agency"
                  value="yes"
                  checked={isAgency === "yes"}
                  onChange={(e) => setIsAgency(e.target.value)}
                />
                <RadioInput
                  label="No"
                  name="agency"
                  value="no"
                  checked={isAgency === "no"}
                  onChange={(e) => setIsAgency(e.target.value)}
                />
              </div>
            </div>
          </div>
          <div>
            <Button to="/Profile" className="bg-brand-primary text-white">
              Create Account
            </Button>
          </div>
        </div>
      </form>
    </section>
  );
};
