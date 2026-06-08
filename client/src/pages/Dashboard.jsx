import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <main className="dashboard-page">
      <section className="dashboard-card">
        <h1>Hello, {user?.name}!</h1>
        <p>Welcome to your LEVELUP LANG dashboard.</p>

        <div className="dashboard-box">
          <h2>Your Learning Area</h2>
          <p>
            This is a protected page. Only logged-in users can see this page.
          </p>
        </div>

        <button onClick={logout} className="logout-button">
          Logout
        </button>
      </section>
    </main>
  );
};

export default Dashboard;