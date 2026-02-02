import Image from "next/image";

export default function ImageComposition() {
  return (
    <div className="w-full py-20">
      <div className="flex gap-10 justify-center">
        <div className="rounded-full overflow-hidden h-full">
          <Image
            className="w-full h-full object-cover"
            src="/thin-1.jpg"
            alt="hero"
            width={800}
            height={1000}
          />
        </div>
        <div className="rounded-full overflow-hidden h-full scale-[1.4]">
          <Image
            className="w-full h-full object-cover"
            src="/thin-2.jpg"
            alt="hero"
            width={800}
            height={1000}
          />
        </div>
        <div className="rounded-full overflow-hidden h-full">
          <Image
            className="w-full h-full object-cover"
            src="/thin-3.jpg"
            alt="hero"
            width={800}
            height={1000}
          />
        </div>
      </div>
    </div>
  );
}
