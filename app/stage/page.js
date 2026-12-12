import LiveScreen from "@/components/LiveScreen";
import { getScreen } from "@/lib/screen-server";

export const metadata = {
  title: "Stage screen",
  robots: { index: false, follow: false },
};

export default async function StagePage() {
  const screen = await getScreen("STAGE_SCREEN");
  return <LiveScreen initial={screen} channel="STAGE_SCREEN" />;
}
