"use client";

type Props = {
  activeCount: number;
};

export function TodoHeader({ activeCount }: Props) {
  return (
    <div className="px-6 pt-6 pb-4 border-b border-gray-100">
      <h1 className="text-xl font-bold text-gray-900">Le mie attività</h1>
      <p className="text-sm text-gray-400 mt-0.5">{activeCount} rimaste</p>
    </div>
  );
}

