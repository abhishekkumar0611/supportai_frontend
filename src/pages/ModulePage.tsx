import { Construction } from "lucide-react";

interface ModulePageProps {
  title: string;
  description: string;
}

export default function ModulePage({
  title,
  description,
}: ModulePageProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          {title}
        </h1>

        <p className="mt-2 text-slate-500">
          {description}
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
        <Construction
          size={40}
          className="mx-auto text-indigo-500"
        />

        <h2 className="mt-4 text-lg font-semibold">
          {title} module
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          API integration will be added in the next phase.
        </p>
      </div>
    </div>
  );
}