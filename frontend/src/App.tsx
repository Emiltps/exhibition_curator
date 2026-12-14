import { useState } from "react";
import ArtworkGrid from "./components/ArtworkGrid";
import { useArtworks } from "./hooks/useArtwork";
import { useExhibition } from "./hooks/useExhibition";
import { useServerWake } from "./hooks/useServerWake";

export default function App() {
  const [term, setTerm] = useState("");
  const { artworks, loading, error, fetchArtworks } = useArtworks();
  const { collection, addArtwork, removeArtwork } = useExhibition();
  const isWaking = useServerWake();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (term.trim()) fetchArtworks(term);
  };

  const isInCollection = (id: number) =>
    collection.some((a) => a.objectID === id);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="p-4 bg-white shadow">
        <h1 className="text-2xl font-bold text-center">Exhibition Curator</h1>
      </header>

      <main className="p-4 max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Search artworks..."
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              className="flex-grow border rounded-lg px-3 py-2"
            />
            <button
              type="submit"
              className="bg-black text-white rounded-lg px-4 py-2"
            >
              Search
            </button>
          </form>
          <div role="status">
            {isWaking ? (
              <div className="mb-4 rounded-lg border border-amber-300 bg-amber-50 p-4 text-center text-amber-900">
                <p className="font-semibold">Waking up the server…</p>
                <p className="text-sm">
                  It sleeps when nobody is using it, so this can take up to a
                  minute.{" "}
                  {loading
                    ? "Your results will appear as soon as it is ready."
                    : "You can search now, and your results will appear when it is ready."}
                </p>
              </div>
            ) : (
              loading && <p className="text-center text-gray-500">Loading...</p>
            )}
          </div>
          {error && <p className="text-center text-red-500">{error}</p>}
          {artworks.length > 0 && (
            <>
              <h2 className="text-xl font-semibold mb-2">Search Results</h2>
              <ArtworkGrid
                artworks={artworks}
                onSelect={(art) =>
                  isInCollection(art.objectID)
                    ? removeArtwork(art)
                    : addArtwork(art)
                }
                isInCollection={isInCollection}
                mode="search"
              />
            </>
          )}
        </div>

        {collection.length > 0 && (
          <aside className="w-full lg:w-96 sticky top-4 self-start max-h-[80vh] overflow-y-auto p-4 bg-white rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-2">Your Exhibition</h2>
            <ArtworkGrid
              artworks={collection}
              onSelect={removeArtwork}
              mode="collection"
            />
          </aside>
        )}
      </main>
    </div>
  );
}
