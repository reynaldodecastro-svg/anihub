import WatchPlayer from "../../components/WatchPlayer";
import { ANIME_LIST } from "../../data/animeData";

export function generateStaticParams() {
  return ANIME_LIST.map((anime) => ({
    id: anime.id,
  }));
}

export default async function WatchPage({ params }) {
  const { id } = await params;
  const anime = ANIME_LIST.find((item) => item.id === id);

  return <WatchPlayer anime={anime} />;
}