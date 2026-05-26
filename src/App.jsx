import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar/Sidebar.jsx";
import Navbar from "./components/Navbar/Navbar.jsx";
import Login from "./pages/Login/Login.jsx";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import Users from "./pages/Users/Users.jsx";
import AddUser from "./pages/AddUser/AddUser.jsx";
import Projects from "./pages/Projects/Projects.jsx";
import Tickets from "./pages/Tickets/Tickets.jsx";
import Chat from "./pages/Chat/Chat.jsx";
import Calendar from "./pages/Calendar/Calendar.jsx";
import Todo from "./pages/Todo/Todo.jsx";

const navItems = [
  { id: "dashboard", label: "Dashboard", short: "DA" },
  { id: "users", label: "Users", short: "US" },
  { id: "add-user", label: "Add User", short: "AU" },
  { id: "projects", label: "Projects", short: "PR" },
  { id: "tickets", label: "Tickets", short: "TI" },
  { id: "chat", label: "Chat", short: "CH" },
  { id: "calendar", label: "Calendar", short: "CA" },
  { id: "todo", label: "Todo", short: "TO" }
];

const initialUsers = [
  { id: 1, name: "Riya Sharma", email: "riya@company.com", password: "riya123", role: "Team Lead", department: "Operations", status: "Active", quality: "96%" },
  { id: 2, name: "Aman Verma", email: "aman@company.com", password: "aman123", role: "Support Agent", department: "Support", status: "Active", quality: "91%" },
  { id: 3, name: "Neha Patel", email: "neha@company.com", password: "neha123", role: "Project Manager", department: "Projects", status: "Busy", quality: "88%" },
  { id: 4, name: "Karan Mehta", email: "karan@company.com", password: "karan123", role: "Ticket Owner", department: "Support", status: "Offline", quality: "72%" }
];

const initialTickets = [
  { id: 4821, title: "Missed callback queue", priority: "High", status: "Unsolved", owner: "Aman Verma" },
  { id: 4822, title: "Email connector delay", priority: "Medium", status: "Unsolved", owner: "Riya Sharma" },
  { id: 4823, title: "Chat routing issue", priority: "High", status: "Unsolved", owner: "Neha Patel" },
  { id: 4824, title: "Daily export failed", priority: "Low", status: "Solved", owner: "Karan Mehta" }
];

const initialChats = {
  Operations: [
    { id: 1, sender: "Riya", text: "SLA is back above target for the afternoon shift.", time: "10:18" },
    { id: 2, sender: "Aman", text: "I moved two callback tickets into review.", time: "10:24" }
  ],
  Projects: [
    { id: 3, sender: "Neha", text: "CRM migration testing is ready for review.", time: "10:31" }
  ],
  Support: [
    { id: 4, sender: "Karan", text: "High priority routing ticket is still unsolved.", time: "10:42" }
  ],
  Managers: [
    { id: 5, sender: "Admin", text: "Please send the evening SLA summary by 6 PM.", time: "11:05" }
  ]
};

const initialTodos = [
  { id: 1, task: "Review callback report", due: "Today", done: true },
  { id: 2, task: "Assign open high priority tickets", due: "Today", done: false },
  { id: 3, task: "Update CRM migration status", due: "Tomorrow", done: false },
  { id: 4, task: "Prepare weekly SLA summary", due: "Friday", done: false }
];

const adminAccount = {
  email: "admin@dashboard.com",
  password: "admin123",
  name: "Admin",
  role: "Admin",
  accountType: "admin"
};

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const [currentAccount, setCurrentAccount] = useState(() => readStorage("dashboardSession", null));
  const [activePage, setActivePage] = useState(() => readStorage("dashboardActivePage", "dashboard"));
  const [users, setUsers] = useState(() => readStorage("dashboardUsers", initialUsers));
  const [tickets, setTickets] = useState(() => readStorage("dashboardTickets", initialTickets));
  const [chats, setChats] = useState(() => readStorage("dashboardChats", initialChats));
  const [todos, setTodos] = useState(() => readStorage("dashboardTodos", initialTodos));

  useEffect(() => localStorage.setItem("dashboardUsers", JSON.stringify(users)), [users]);
  useEffect(() => localStorage.setItem("dashboardTickets", JSON.stringify(tickets)), [tickets]);
  useEffect(() => localStorage.setItem("dashboardChats", JSON.stringify(chats)), [chats]);
  useEffect(() => localStorage.setItem("dashboardTodos", JSON.stringify(todos)), [todos]);
  useEffect(() => localStorage.setItem("dashboardActivePage", JSON.stringify(activePage)), [activePage]);
  useEffect(() => {
    if (currentAccount) {
      localStorage.setItem("dashboardSession", JSON.stringify(currentAccount));
    } else {
      localStorage.removeItem("dashboardSession");
    }
  }, [currentAccount]);

  const goTo = (page) => setActivePage(page);
  const login = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (normalizedEmail === adminAccount.email && password === adminAccount.password) {
      setCurrentAccount({ name: adminAccount.name, email: adminAccount.email, role: adminAccount.role, accountType: "admin" });
      setActivePage("dashboard");
      return { ok: true };
    }

    const matchedUser = users.find((user) => user.email.toLowerCase() === normalizedEmail && user.password === password);
    if (matchedUser) {
      setCurrentAccount({
        id: matchedUser.id,
        name: matchedUser.name,
        email: matchedUser.email,
        role: matchedUser.role,
        accountType: "user"
      });
      setActivePage("dashboard");
      return { ok: true };
    }

    return { ok: false, message: "Only admin or saved User Management credentials can login." };
  };
  const logout = () => {
    setCurrentAccount(null);
    setActivePage("dashboard");
  };
  const addUser = (newUser) => {
    setUsers((currentUsers) => [
      {
        ...newUser,
        id: Date.now(),
        status: "Active",
        quality: "100%"
      },
      ...currentUsers
    ]);
    goTo("users");
  };
  const deleteUser = (userId) => {
    setUsers((currentUsers) => currentUsers.filter((user) => user.id !== userId));
    if (currentAccount?.id === userId) {
      logout();
    }
  };
  const addTicket = (ticket) => {
    setTickets((currentTickets) => [{ ...ticket, id: Date.now(), status: "Unsolved" }, ...currentTickets]);
  };
  const toggleTicketStatus = (ticketId) => {
    setTickets((currentTickets) =>
      currentTickets.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, status: ticket.status === "Solved" ? "Unsolved" : "Solved" } : ticket
      )
    );
  };
  const sendMessage = (room, text) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setChats((currentChats) => ({
      ...currentChats,
      [room]: [...currentChats[room], { id: Date.now(), sender: "Admin", text, time: timestamp }]
    }));
  };
  const addTodo = (todo) => {
    setTodos((currentTodos) => [{ ...todo, id: Date.now(), done: false }, ...currentTodos]);
  };
  const toggleTodo = (todoId) => {
    setTodos((currentTodos) => currentTodos.map((todo) => (todo.id === todoId ? { ...todo, done: !todo.done } : todo)));
  };
  const updateTodo = (todoId, updates) => {
    setTodos((currentTodos) => currentTodos.map((todo) => (todo.id === todoId ? { ...todo, ...updates } : todo)));
  };
  const deleteTodo = (todoId) => {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== todoId));
  };
  const activeItem = navItems.find((item) => item.id === activePage) ?? navItems[0];

  if (!currentAccount) {
    return <Login onLogin={login} />;
  }

  const pages = {
    dashboard: <Dashboard currentAccount={currentAccount} goTo={goTo} tickets={tickets} todos={todos} users={users} />,
    users: <Users deleteUser={deleteUser} goTo={goTo} users={users} />,
    "add-user": <AddUser goTo={goTo} onAddUser={addUser} />,
    projects: <Projects goTo={goTo} />,
    tickets: <Tickets addTicket={addTicket} goTo={goTo} tickets={tickets} toggleTicketStatus={toggleTicketStatus} />,
    chat: <Chat chats={chats} goTo={goTo} sendMessage={sendMessage} />,
    calendar: <Calendar goTo={goTo} />,
    todo: <Todo addTodo={addTodo} deleteTodo={deleteTodo} goTo={goTo} todos={todos} toggleTodo={toggleTodo} updateTodo={updateTodo} />
  };

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} items={navItems} onNavigate={goTo} />
      <div className="content-shell">
        <Navbar activeLabel={activeItem.label} currentAccount={currentAccount} onLogout={logout} />
        <main className="page-area">{pages[activePage]}</main>
      </div>
    </div>
  );
}
