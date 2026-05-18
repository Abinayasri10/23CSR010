

const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Alice" },
];

function getUserById(id) {
  return users.find((user) => user.id === parseInt(id));
}

module.exports = {
  getUserById,
};