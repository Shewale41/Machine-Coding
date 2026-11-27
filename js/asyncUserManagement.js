let users = [
  { id: 1, name: "Amit", age: 22, active: true },
  { id: 2, name: "Priya", age: 25, active: false },
  { id: 3, name: "Rahul", age: 19, active: true }
];

function addUser(users, user) {
  if (!Array.isArray(users)) return [];
  return [...users, user];
}

function getUserById(users, id) {
  if (!Array.isArray(users)) return null;
  return users.find(user => user.id === id) ?? null;
}

function updateUser(users, id, updates) {
  if (!Array.isArray(users)) return [];

  return users.map(user =>
    user.id === id ? { ...user, ...updates } : user
  );
}

function deleteUser(users, id) {
  if (!Array.isArray(users)) return [];

  return users.filter(user => user.id !== id);
}

async function getActiveUsersAsync(users) {
  try {
    if (!Array.isArray(users)) {
      throw new Error("Users must be an array");
    }

    const activeUsers = users.filter(user => user.active);

    return await simulateDelay(activeUsers);
  } catch (error) {
    throw error;
  }
}

function simulateDelay(data) {
  return new Promise(resolve => {
    setTimeout(() => resolve(data), 500);
  });
}