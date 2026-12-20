import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <main className="ambient-shell flex-1">
      <div className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8">
        <div className="flex items-center justify-between border-b border-border/70 pb-5">
          <Skeleton className="h-9 w-28 rounded-xl" />
          <Skeleton className="size-9 rounded-full" />
        </div>
        <div className="py-10">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="mt-3 h-10 w-80 max-w-full" />
          <Skeleton className="mt-3 h-5 w-[28rem] max-w-full" />
        </div>
        <div className="grid gap-6 lg:grid-cols-[minmax(17rem,0.72fr)_minmax(0,1.28fr)]">
          {[0, 1].map((item) => (
            <Card key={item} className="border-border/70 bg-card/80 shadow-xl shadow-foreground/[0.04] backdrop-blur-xl">
              <CardHeader>
                <Skeleton className="h-6 w-40" />
                <Skeleton className="mt-2 h-4 w-56 max-w-full" />
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-9 w-28" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}
