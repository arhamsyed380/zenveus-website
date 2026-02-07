"use client";
import Container from "../../Container";
import { ApproachContent } from "../../../data/ourApproach";

type Props = {
  content: ApproachContent;
};

function ScrollableTextSection({ content }: Props) {
  return (
    <Container className="relative section">
      <div className="text-white mt-10 py-4 md:py-8">
        <div className="rounded-3xl bg-primary-gray p-6 md:p-8 gap-8">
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

              <div className="space-y-6 text-lg font-semibold">
                {content.messages.map((message, index) => {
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

export default ScrollableTextSection;