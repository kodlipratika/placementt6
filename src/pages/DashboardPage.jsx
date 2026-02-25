import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "../components/ui/card";

const readinessScore = 72;
const readinessMax = 100;

const skillData = [
  { skill: "DSA", score: 75 },
  { skill: "System Design", score: 60 },
  { skill: "Communication", score: 80 },
  { skill: "Resume", score: 85 },
  { skill: "Aptitude", score: 70 }
];

const activityDays = [
  { label: "Mon", active: true },
  { label: "Tue", active: true },
  { label: "Wed", active: false },
  { label: "Thu", active: true },
  { label: "Fri", active: false },
  { label: "Sat", active: true },
  { label: "Sun", active: false }
];

const assessments = [
  { title: "DSA Mock Test", schedule: "Tomorrow, 10:00 AM" },
  { title: "System Design Review", schedule: "Wed, 2:00 PM" },
  { title: "HR Interview Prep", schedule: "Friday, 11:00 AM" }
];

function ReadinessRing() {
  const radius = 72;
  const circumference = 2 * Math.PI * radius;
  const progress = readinessScore / readinessMax;
  const dashOffset = circumference * (1 - progress);

  return (
    <div className="flex flex-col items-center justify-center py-3">
      <svg width="192" height="192" viewBox="0 0 192 192" aria-label="Overall Readiness 72 out of 100">
        <circle
          cx="96"
          cy="96"
          r={radius}
          fill="none"
          stroke="hsl(245 35% 92%)"
          strokeWidth="14"
        />
        <circle
          cx="96"
          cy="96"
          r={radius}
          fill="none"
          stroke="hsl(245 58% 51%)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 96 96)"
          className="progress-ring-circle"
          style={{ "--dash-offset": dashOffset }}
        />
      </svg>
      <div className="-mt-28 text-center">
        <p className="text-4xl font-bold text-ink">
          {readinessScore}
          <span className="text-xl text-muted">/{readinessMax}</span>
        </p>
        <p className="mt-1 text-sm text-muted">Readiness Score</p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Overall Readiness</CardTitle>
          <CardDescription>Current combined preparation score</CardDescription>
        </CardHeader>
        <CardContent>
          <ReadinessRing />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Skill Breakdown</CardTitle>
          <CardDescription>Radar view across key interview dimensions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={skillData}>
                <PolarGrid stroke="hsl(245 22% 84%)" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: "hsl(240 12% 45%)", fontSize: 12 }} />
                <Radar
                  dataKey="score"
                  stroke="hsl(245 58% 51%)"
                  fill="hsl(245 58% 51%)"
                  fillOpacity={0.25}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Continue Practice</CardTitle>
          <CardDescription>Resume your latest problem-solving track</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm text-muted">Last topic</p>
            <p className="text-lg font-semibold text-ink">Dynamic Programming</p>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-sm text-muted">
              <span>Progress</span>
              <span>3/10 completed</span>
            </div>
            <div className="h-2.5 rounded-full bg-indigo-100">
              <div className="h-2.5 w-[30%] rounded-full bg-primary" />
            </div>
          </div>
          <button
            type="button"
            className="inline-flex rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Continue
          </button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Weekly Goals</CardTitle>
          <CardDescription>Problems Solved: 12/20 this week</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-1.5">
            <div className="h-2.5 rounded-full bg-indigo-100">
              <div className="h-2.5 w-[60%] rounded-full bg-primary" />
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {activityDays.map((day) => (
              <div key={day.label} className="flex flex-col items-center gap-1.5">
                <div
                  className={`h-7 w-7 rounded-full border border-indigo-200 ${
                    day.active ? "bg-primary" : "bg-white"
                  }`}
                />
                <span className="text-xs text-muted">{day.label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Upcoming Assessments</CardTitle>
          <CardDescription>Planned events for the next few days</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {assessments.map((item) => (
              <li
                key={item.title}
                className="flex flex-col justify-between rounded-lg border border-indigo-100 px-4 py-3 md:flex-row md:items-center"
              >
                <span className="font-medium text-ink">{item.title}</span>
                <span className="text-sm text-muted">{item.schedule}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </section>
  );
}
