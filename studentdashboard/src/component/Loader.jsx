import { LoaderCircle } from "lucide-react";

export default function Loader({ label = "Loading..." }) {

  return (

    <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-[#8d6e63]">

      <LoaderCircle
        className="animate-spin"
        size={30}
      />

      <p className="text-sm text-[#8b817a]">
        {label}
      </p>

    </div>
  );
}