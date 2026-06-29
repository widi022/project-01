import { Card, CardContent } from "@/components/ui/card";
import { ErrorState } from "@/components/common/ErrorState";
import { Loading } from "@/components/common/Loading";
import type { User } from "@/lib/api";

type AdminPageProps = {
  overview?: {
    totals?: { users: number; books: number };
    loans?: { active: number; overdue: number };
  };
  users: User[];
  isLoading: boolean;
  isError: boolean;
};

export function AdminPage({ overview, users, isLoading, isError }: AdminPageProps) {
  if (isLoading) return <Loading label="Loading admin..." />;
  if (isError) return <ErrorState message="Gagal memuat dashboard admin" />;

  const stats = [
    ["Users", overview?.totals?.users ?? users.length],
    ["Books", overview?.totals?.books ?? 0],
    ["Active Loans", overview?.loans?.active ?? 0],
    ["Overdue", overview?.loans?.overdue ?? 0],
  ];

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-4">
        {stats.map(([label, value]) => (
          <Card key={label} className="rounded-lg border-0 shadow-sm">
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="mt-2 text-3xl font-bold">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="rounded-lg border-0 shadow-sm">
        <CardContent className="space-y-4 p-5">
          <h2 className="text-xl font-bold">Latest Users</h2>
          {users.map((user) => (
            <div key={user.id} className="flex items-center justify-between border-b py-3 last:border-0">
              <div>
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
              <span className="rounded-full bg-[#F6F9FE] px-3 py-1 text-sm font-semibold">
                {user.role}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}
