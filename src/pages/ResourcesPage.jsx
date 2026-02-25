import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { getHistory, setSelectedResultId } from "../lib/storage";

export default function ResourcesPage() {
  const navigate = useNavigate();
  const history = useMemo(() => getHistory(), []);

  const openResult = (id) => {
    setSelectedResultId(id);
    navigate(`/results?id=${id}`);
  };

  return (
    <section className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>History</CardTitle>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <p className="text-sm text-muted">No analysis history yet. Run an analysis in Practice.</p>
          ) : (
            <ul className="space-y-3">
              {history.map((entry) => (
                <li
                  key={entry.id}
                  className="flex flex-col gap-2 rounded-lg border border-indigo-100 p-4 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <p className="font-medium text-ink">
                      {entry.company || "Unknown company"} - {entry.role || "Unknown role"}
                    </p>
                    <p className="text-sm text-muted">{new Date(entry.createdAt).toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-primary">
                      Score: {entry.readinessScore}
                    </span>
                    <button
                      type="button"
                      onClick={() => openResult(entry.id)}
                      className="rounded-lg border border-indigo-200 px-3 py-1.5 text-sm font-medium text-primary transition hover:bg-indigo-50"
                    >
                      Open
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
