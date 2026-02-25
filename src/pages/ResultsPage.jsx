import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { getLatestResult, getResultById, getSelectedResultId } from "../lib/storage";

function SkillTags({ grouped }) {
  return (
    <div className="space-y-3">
      {Object.entries(grouped).map(([category, skills]) => (
        <div key={category}>
          <p className="mb-1 text-sm font-medium text-ink">{category}</p>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={`${category}_${skill}`}
                className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-medium text-primary"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ResultsPage() {
  const [searchParams] = useSearchParams();
  const selectedFromQuery = searchParams.get("id");

  const result = useMemo(() => {
    if (selectedFromQuery) return getResultById(selectedFromQuery);
    const selected = getSelectedResultId();
    if (selected) {
      const bySelected = getResultById(selected);
      if (bySelected) return bySelected;
    }
    return getLatestResult();
  }, [selectedFromQuery]);

  if (!result) {
    return (
      <section className="mx-auto max-w-4xl p-6">
        <Card>
          <CardHeader>
            <CardTitle>No analysis found</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted">
              Run an analysis from Practice to generate your first result.
            </p>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl space-y-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle>Readiness Score: {result.readinessScore}/100</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-2 text-sm text-muted md:grid-cols-3">
          <p>Company: {result.company || "Not provided"}</p>
          <p>Role: {result.role || "Not provided"}</p>
          <p>{new Date(result.createdAt).toLocaleString()}</p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Key skills extracted</CardTitle>
          </CardHeader>
          <CardContent>
            <SkillTags grouped={result.extractedSkills} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>10 likely interview questions</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal space-y-2 pl-4 text-sm text-ink">
              {result.questions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Round-wise preparation checklist</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {result.checklist.map((round) => (
            <div key={round.round}>
              <p className="mb-2 font-semibold text-ink">{round.round}</p>
              <ul className="list-disc space-y-1 pl-5 text-sm text-ink">
                {round.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>7-day plan</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {result.plan.map((day) => (
            <div key={day.day} className="rounded-lg border border-indigo-100 p-4">
              <p className="text-sm font-semibold text-primary">{day.day}</p>
              <p className="mb-2 text-sm text-ink">{day.focus}</p>
              <ul className="list-disc space-y-1 pl-4 text-sm text-muted">
                {day.tasks.map((task) => (
                  <li key={task}>{task}</li>
                ))}
              </ul>
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}
