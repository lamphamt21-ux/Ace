import React, { useMemo, useState } from "react";
import { Trophy, Users, ListChecks, Plus, Trash2, Medal, Edit3 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ACELeaderboardWebsite() {
  const [activeTab, setActiveTab] = useState("leaderboard");

  const [people, setPeople] = useState([
    { id: 1, name: "Lam", team: "Team A", points: 120 },
    { id: 2, name: "Alex", team: "Team B", points: 95 },
    { id: 3, name: "Mia", team: "Team A", points: 80 },
    { id: 4, name: "Jordan", team: "Team C", points: 70 },
  ]);

  const [tasks, setTasks] = useState([
    { id: 1, title: "Attend weekly meeting", points: 10 },
    { id: 2, title: "Bring a new member", points: 25 },
    { id: 3, title: "Complete ACE task", points: 15 },
  ]);

  const [newPerson, setNewPerson] = useState({ name: "", team: "", points: 0 });
  const [newTask, setNewTask] = useState({ title: "", points: 0 });

  const rankedPeople = useMemo(() => {
    return [...people].sort((a, b) => b.points - a.points);
  }, [people]);

  const teamTotals = useMemo(() => {
    const totals = {};
    people.forEach((person) => {
      if (!totals[person.team]) totals[person.team] = 0;
      totals[person.team] += Number(person.points || 0);
    });
    return Object.entries(totals)
      .map(([team, points]) => ({ team, points }))
      .sort((a, b) => b.points - a.points);
  }, [people]);

  const updatePersonPoints = (id, points) => {
    setPeople((prev) =>
      prev.map((person) =>
        person.id === id ? { ...person, points: Number(points) } : person
      )
    );
  };

  const updatePersonTeam = (id, team) => {
    setPeople((prev) =>
      prev.map((person) => (person.id === id ? { ...person, team } : person))
    );
  };

  const updateTaskPoints = (id, points) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, points: Number(points) } : task))
    );
  };

  const addPerson = () => {
    if (!newPerson.name.trim() || !newPerson.team.trim()) return;
    setPeople((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: newPerson.name.trim(),
        team: newPerson.team.trim(),
        points: Number(newPerson.points || 0),
      },
    ]);
    setNewPerson({ name: "", team: "", points: 0 });
  };

  const addTask = () => {
    if (!newTask.title.trim()) return;
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), title: newTask.title.trim(), points: Number(newTask.points || 0) },
    ]);
    setNewTask({ title: "", points: 0 });
  };

  const removePerson = (id) => setPeople((prev) => prev.filter((person) => person.id !== id));
  const removeTask = (id) => setTasks((prev) => prev.filter((task) => task.id !== id));

  const tabs = [
    { id: "leaderboard", label: "Leaderboard", icon: Trophy },
    { id: "tasks", label: "Weekly Tasks", icon: ListChecks },
    { id: "teams", label: "Teams", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8 text-slate-900">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="rounded-3xl bg-white shadow-sm p-6 md:p-8 border border-slate-200">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">ACE Points Tracker</p>
              <h1 className="text-3xl md:text-5xl font-bold mt-2">ACE Leaderboard</h1>
              <p className="text-slate-600 mt-3 max-w-2xl">
                Update points, manage weekly tasks, add people to teams, and see who is leading in ACE.
              </p>
            </div>
            <div className="bg-slate-900 text-white rounded-2xl p-5 min-w-[190px]">
              <p className="text-sm text-slate-300">Current Leader</p>
              <p className="text-2xl font-bold mt-1">{rankedPeople[0]?.name || "No one yet"}</p>
              <p className="text-sm text-slate-300 mt-1">{rankedPeople[0]?.points || 0} points</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 bg-white rounded-2xl p-2 shadow-sm border border-slate-200">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 font-semibold transition ${
                  activeTab === tab.id
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon size={18} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {activeTab === "leaderboard" && (
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="md:col-span-2 rounded-3xl shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-2xl font-bold">Individual Leaderboard</h2>
                  <Trophy className="text-slate-500" />
                </div>
                <div className="space-y-3">
                  {rankedPeople.map((person, index) => (
                    <div key={person.id} className="flex items-center gap-4 bg-slate-50 rounded-2xl p-4 border border-slate-200">
                      <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-lg">{person.name}</p>
                          {index === 0 && <Medal size={18} />}
                        </div>
                        <p className="text-sm text-slate-500">{person.team}</p>
                      </div>
                      <input
                        type="number"
                        value={person.points}
                        onChange={(e) => updatePersonPoints(person.id, e.target.value)}
                        className="w-24 rounded-xl border border-slate-300 px-3 py-2 text-right font-bold bg-white"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow-sm">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-5">Team Rankings</h2>
                <div className="space-y-3">
                  {teamTotals.map((team, index) => (
                    <div key={team.team} className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
                      <p className="text-sm text-slate-500">#{index + 1}</p>
                      <p className="text-xl font-bold">{team.team}</p>
                      <p className="text-slate-600">{team.points} total points</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "tasks" && (
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="md:col-span-2 rounded-3xl shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-5">
                  <ListChecks />
                  <h2 className="text-2xl font-bold">Weekly Tasks</h2>
                </div>
                <div className="space-y-3">
                  {tasks.map((task) => (
                    <div key={task.id} className="flex items-center gap-3 bg-slate-50 rounded-2xl p-4 border border-slate-200">
                      <Edit3 size={18} className="text-slate-500" />
                      <p className="flex-1 font-semibold">{task.title}</p>
                      <input
                        type="number"
                        value={task.points}
                        onChange={(e) => updateTaskPoints(task.id, e.target.value)}
                        className="w-24 rounded-xl border border-slate-300 px-3 py-2 text-right font-bold bg-white"
                      />
                      <Button variant="ghost" onClick={() => removeTask(task.id)}>
                        <Trash2 size={18} />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow-sm">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">Add Task</h2>
                <div className="space-y-3">
                  <input
                    placeholder="Task name"
                    value={newTask.title}
                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2"
                  />
                  <input
                    type="number"
                    placeholder="Points"
                    value={newTask.points}
                    onChange={(e) => setNewTask({ ...newTask, points: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2"
                  />
                  <Button onClick={addTask} className="w-full rounded-xl">
                    <Plus size={18} className="mr-2" /> Add Weekly Task
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "teams" && (
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="md:col-span-2 rounded-3xl shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-5">
                  <Users />
                  <h2 className="text-2xl font-bold">People & Teams</h2>
                </div>
                <div className="space-y-3">
                  {people.map((person) => (
                    <div key={person.id} className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-slate-50 rounded-2xl p-4 border border-slate-200 items-center">
                      <p className="font-bold text-lg">{person.name}</p>
                      <input
                        value={person.team}
                        onChange={(e) => updatePersonTeam(person.id, e.target.value)}
                        className="rounded-xl border border-slate-300 px-3 py-2 bg-white"
                      />
                      <input
                        type="number"
                        value={person.points}
                        onChange={(e) => updatePersonPoints(person.id, e.target.value)}
                        className="rounded-xl border border-slate-300 px-3 py-2 bg-white"
                      />
                      <Button variant="ghost" onClick={() => removePerson(person.id)}>
                        <Trash2 size={18} className="mr-2" /> Remove
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow-sm">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">Add Person</h2>
                <div className="space-y-3">
                  <input
                    placeholder="Name"
                    value={newPerson.name}
                    onChange={(e) => setNewPerson({ ...newPerson, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2"
                  />
                  <input
                    placeholder="Team name"
                    value={newPerson.team}
                    onChange={(e) => setNewPerson({ ...newPerson, team: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2"
                  />
                  <input
                    type="number"
                    placeholder="Starting points"
                    value={newPerson.points}
                    onChange={(e) => setNewPerson({ ...newPerson, points: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2"
                  />
                  <Button onClick={addPerson} className="w-full rounded-xl">
                    <Plus size={18} className="mr-2" /> Add Person
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
