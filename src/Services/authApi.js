export async function loginRequest({ username, password }) {
  // FIRST → try fake users
  const users =
    JSON.parse(localStorage.getItem("fakeUsers")) || [];

  const localUser = users.find(
    (u) =>
      u.username === username && u.password === password
  );

  if (localUser) {
    return {
      ...localUser,
      token: "fake-token",
    };
  }

  // OTHERWISE → try DummyJSON users
  const res = await fetch("https://dummyjson.com/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username,
      password,
    }),
  });

  if (!res.ok) throw new Error("Invalid credentials");

  return res.json();
}

export async function registerRequest(userData) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users =
        JSON.parse(localStorage.getItem("fakeUsers")) || [];

      const exists = users.find(
        (u) => u.username === userData.username
      );

      if (exists) {
        reject(new Error("Email already registered"));
        return;
      }

      resolve(userData);
    }, 500);
  });
}