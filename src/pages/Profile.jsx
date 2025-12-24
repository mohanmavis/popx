import React from "react";
import profileImage from "../assets/profileImage.png";
import cameraIcon from "../assets/cameraIcon.png";

export const Profile = () => {
  return (
    <section className="bg-background h-full">
      <div className="px-6 pt-6 pb-4 bg-white border-netural-100">
        <h1 className="text-lg font-medium text-[#1D2226] text-left">
          Account Settings
        </h1>
      </div>

      <div className="px-3 py-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="relative">
            <img
              src={profileImage}
              alt="Profile Picture"
              className="w-[76px] h-[76px] rounded-full object-cover"
            />

            <div className="absolute bottom-0 right-0 bg-brand-primary w-[24px] h-[24px] rounded-full flex items-center justify-center cursor-pointer">
              <img
                src={cameraIcon}
                alt="Change profile image"
                className="w-[20px] h-[20px] object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <h2 className="text-lg font-bold text-[#1D2226] leading-right">
              Marry Doe
            </h2>
            <p className="text-sm text-neutral-600 font-medium">
              Marry@Gmail.com
            </p>
          </div>
        </div>
        <p className="text-[14px] leading-[22px] text-netural-500">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing <br />
          Elitr, SedDiam Nonumy Eirmod Tempor Invidunt Ut <br />
          Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>

        <div className="flex-1 border-t border-b border-dashed border-neutral-300 my-4 bg-neutral-50/30">
          {/* This empty space fills the area between the two dotted lines */}
        </div>
      </div>
      <div className="h-px bg-netural-200 mx-6 mt-6" />
    </section>
  );
};
