import { Alfa_Slab_One, DM_Sans } from "next/font/google";
import ChristmasPage from "../../components/ChristmasPage";

const slab = Alfa_Slab_One({ subsets: ["latin"], weight: "400", variable: "--font-xmas-slab" });
const dm = DM_Sans({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-xmas-sans" });

export const metadata = {
  title: "Christmas Dinner · Sat 12 Dec",
  description: "Everything you need for Christmas dinner: times, menu, map and what to bring.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className={`${slab.variable} ${dm.variable}`}>
      <ChristmasPage />
    </div>
  );
}
