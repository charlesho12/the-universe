import TopBar from "./TopBar";
import StatusBar from "./StatusBar";

export default function UniverseShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-universe-bg">
      <TopBar />
      <main className="flex-1 overflow-auto">{children}</main>
      <StatusBar />
    </div>
  );
}
