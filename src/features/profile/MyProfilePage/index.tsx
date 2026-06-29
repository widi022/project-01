import type { User } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ErrorState } from "@/components/common/ErrorState";
import { Loading } from "@/components/common/Loading";

type ProfileUser = User & { stats?: Record<string, number> };

type MyProfilePageProps = {
  user?: ProfileUser;
  isLoading: boolean;
  isError: boolean;
};

export function MyProfilePage({ user, isLoading, isError }: MyProfilePageProps) {
  if (isLoading) return <Loading label="Loading profile..." />;
  if (isError || !user) return <ErrorState message="Profile tidak ditemukan" />;

  return (
    <section className="min-h-[540px] space-y-7">
      <h1 className="text-[30px] font-bold leading-tight text-[#080b13]">
        Profile
      </h1>
      <Card className="w-full max-w-[632px] rounded-lg border-0 shadow-[0_10px_32px_rgba(15,23,42,0.05)]">
        <CardContent className="space-y-6 p-6 sm:p-7">
          <img
            src={user.profilePhoto || "/image1.png"}
            alt={user.name}
            className="size-[72px] rounded-full object-cover"
          />
          {[
            ["Name", user.name],
            ["Email", user.email],
            ["Nomor Handphone", user.phone || "-"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="flex items-center justify-between gap-6 text-[17px]"
            >
              <span className="text-slate-600">{label}</span>
              <span className="text-right font-bold text-[#080b13]">{value}</span>
            </div>
          ))}
          <Button className="mt-2 h-[52px] w-full rounded-full bg-[#1C65DA] text-base font-bold text-white hover:bg-[#1556C0]">
            Update Profile
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}
