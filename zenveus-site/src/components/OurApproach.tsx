"use client";
import Container from "./Container";
import Arrow from "./icons/Arrow";
import { ourApproach } from "../data/ourApproach";

function OurApproach() {
  return (
    <Container className="relative section">
      <div className="text-white py-4 md:py-8">
        <div className="rounded-3xl bg-primary-gray p-6 md:p-8 md:grid md:grid-cols-5 gap-8">
          {/* Left Section - Takes 2 columns (40%) */}
          <div className="md:col-span-2 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-3xl lg:text-5xl md:text-4xl font-semibold">
                  {ourApproach.title}
                </h1>
                <p className="text-gray max-w-md font-semibold text-xl">{ourApproach.subtitle}</p>
                <p className="text-gray max-w-md text-base">{ourApproach.description}</p>
              </div>

              <button className="pl-7 py-2 pr-1 flex items-center text-primary gap-x-4 border rounded-full border-primary font-bold text-sm lg:text-base">
                Find Out How <Arrow size={33} />
              </button>
            </div>

            <div className="mt-auto">
              <img
                src={ourApproach.image}
                alt="Illustration"
                className="w-full max-w-[300px]"
              />
            </div>
          </div>

          {/* Right Section - Takes 3 columns (60%) */}
          <div className="md:col-span-3 mt-8 md:mt-0">
            <div className="h-[650px] md:h-[650px] overflow-y-auto pr-4 space-y-6 custom-scrollbar">
              <style jsx>{`
                .custom-scrollbar::-webkit-scrollbar {
                  width: 6px;
                  border-radius: 999px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                  background: #1F2937;
                  border-radius: 999px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                  background: #EF4444;
                  border-radius: 10px;
                  min-height: 50px;
                }
                .custom-scrollbar::-webkit-scrollbar-button {
                  width: 0;
                  height: 0;
                  display: none;
                }
              `}</style>

              <div className="space-y-6 text-lg bg-background p-6 rounded-xl font-semibold">
                {ourApproach.messages.map((message, index) => {
                  if (message.type === "highlight") {
                    return (
                      <div
                        key={index}
                        className="p-4 rounded-lg"
                        style={{ backgroundColor: "rgba(235, 57, 60, 0.2)" }}
                      >
                        <p className="text-gray">{message.text}</p>
                      </div>
                    );
                  }
                  if (message.type === "red") {
                    return (
                      <p key={index} className="text-red-500">{message.text}</p>
                    );
                  }
                  // Default: normal
                  return (
                    <p key={index} className="text-gray">{message.text}</p>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}

export default OurApproach;
