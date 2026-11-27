import UniqueLoading from "@/components/ui/morph-loading";

export default function Loading() {
  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-paper"
      role="status"
      aria-label="Memuat"
    >
      <UniqueLoading variant="morph" size="lg" />
    </div>
  );
}
