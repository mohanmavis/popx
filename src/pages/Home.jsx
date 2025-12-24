import React from "react";
import { Button } from "../components/Button";

export const Home = () => {
  return (
    <section className="bg-background h-full">
      <div className="flex flex-col justify-end h-full gap-4 px-6 py-14">
        <div className="flex flex-col gap-2">
          <h1 className="text-[28px] font-bold leading-none text-neutral-900">
            Welcome to PopX
          </h1>
          <p className="text-base text-neutral-500">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {/* Primary Button */}
          <Button to="/signup" className="bg-brand-primary text-white">
            Create Account
          </Button>

          {/* Secondary Button */}
          <Button to="/login" className="bg-brand-secondary text-violet-900">
            Already Registered? Login
          </Button>
        </div>
      </div>
    </section>
  );
};
