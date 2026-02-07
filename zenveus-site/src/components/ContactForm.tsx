"use client";

import Button from "@/components/Button";
import { senFont, urbanist } from "@/app/fonts";
import ArrowLink from "@icons/ArrowLink";

const ContactForm = () => {
  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log(
      `Full Name: ${e.target.name.value}, Email Address: ${e.target.email.value}, Phone Number: ${e.target.phoneNo.value}, Have An Idea?: ${e.target.idea.value}`
    );
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#2F313D] pl-6 pr-6 pt-12 pb-12 rounded-2xl lg:col-span-2 lg:grid lg:grid-cols-2 gap-6"
    >
      <div className="col-span-1 space-y-5">
        <div>
          <label
            htmlFor="name"
            className={`${senFont.className} block text-lg font-bold text-[#FFFFFF]`}
          >
            Full Name
          </label>
          <input
            type="text"
            id="name"
            className={`${urbanist.className} w-full mt-2 p-4 border border-[#434655] rounded-lg bg-[#434655]`}
            placeholder="Your Full Name"
            required
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className={`${senFont.className} block text-lg font-bold text-[#FFFFFF]`}
          >
            Email Address
          </label>
          <input
            type="email"
            id="email"
            className={`${urbanist.className} w-full mt-2 p-4 border border-[#434655] rounded-lg bg-[#434655]`}
            placeholder="Your Email Address"
            required
            pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
          />
        </div>
        <div>
          <label
            htmlFor="phoneNo"
            className={`${senFont.className} block text-lg font-bold text-[#FFFFFF]`}
          >
            Phone Number
          </label>
          <input
            type="text"
            id="phoneNo"
            className={`${urbanist.className} w-full mt-2 p-4 border border-[#434655] rounded-lg bg-[#434655]`}
            placeholder="Your Phone Number"
            required
          />
        </div>
      </div>

      {/* Right Side (Idea Textarea) */}
      <div className="col-span-1">
        <div>
          <label
            htmlFor="idea"
            className={`${senFont.className} block text-lg font-bold text-[#FFFFFF]`}
          >
            Have An Idea?
          </label>
          <textarea
            id="idea"
            rows={11}
            className={`${urbanist.className} w-full mt-2 p-2 border border-[#434655] rounded-lg bg-[#434655] resize-none`}
            placeholder="Your Idea"
            required
          ></textarea>
        </div>
      </div>

      <div className="col-span-2 flex justify-center mt-6 text-sm lg:text-lg">
        <Button icon={ArrowLink} rotateOnHover>
          Submit Now
        </Button>
      </div>
    </form>
  );
};

export default ContactForm;
