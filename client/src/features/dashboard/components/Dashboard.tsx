import { StatsPanel } from "./StatsPanel";
import { RecentActivity } from "./RecentActivity";
import styles from "./Dashboard.module.css";
import { useEffect, useState } from "react";

// http://localhost:4000/api/stats
// http://localhost:4000/api/stats/recent

export function Dashboard() {
  // 🔴 TODO:
  // 1. use "fetch" to get data from http://localhost:4000/api/stats and http://localhost:4000/api/stats/recent
  // 2. display the stats and recent activity data
  // 3. handle loading and error states
  // Bonus: extract the data fetching logic into dashboardApi.ts
  const [stats, setStats] = useState(null);
  const [recentStats, setRecentStats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getData() {

      try {
        const ResStats = await fetch("http://localhost:4000/api/stats");
        const statsData = await ResStats.json();
        const ResRecent = await fetch("http://localhost:4000/api/stats/recent")
        const recentData = await ResRecent.json();

        //console.log(statsData.data)
        setStats(statsData.data);
        setRecentStats(recentData.data);
        setLoading(false);
      }
      catch (err) {
        setError("Error");
        setLoading(false);
      } finally {
        setLoading(false);
      }
    }
    getData();
  })

  if (loading) {
    return <div>Loading...</div>
  }
  //console.log(stats)
  // if (error !== " ") {
  //   return <div>{error}</div>
  // }

  return (
    <div className={styles.dashboard}>
      <h1>Dashboard</h1>
      <StatsPanel stats={stats} />
      <RecentActivity tickets={recentStats} />
    </div>
  );
}
