import React, { useState } from "react";
import { Button } from "../components/Button";
import { InputField } from "../components/InputField";

export const Login = () => {
  return (
    <section className="bg-background h-full">
      <form className="flex flex-col justify-start h-full gap-4 px-6 py-14">
        <div className="flex flex-col gap-2">
          <h1 className="text-[28px] font-bold leading-none text-neutral-900">
            Signin to your <br />
            Popx account
          </h1>
          <p className="text-base text-neutral-500">
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipisicing elit.
          </p>
        </div>

        <div className="flex flex-col gap-6 mt-4">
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

          <Button to="/Profile" className="bg-[#6c25ff] text-white">
            Login
          </Button>
        </div>
      </form>
    </section>
  );
};
