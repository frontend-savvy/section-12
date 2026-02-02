import ImageComposition from "@/components/image-composition";
import Wrapper from "@/components/layout/wrapper";
import TextContent from "@/components/text-content";

export default function Hero() {
  return (
    <div className="w-full h-screen flex items-center">
      <Wrapper className="flex flex-col md:flex-row justify-between items-center w-full gap-10 md:gap-30">
        <TextContent />
        <ImageComposition />
      </Wrapper>
    </div>
  );
}
