const user = process.env.MONGO_INITDB_ROOT_USERNAME;
const pass = process.env.MONGO_INITDB_ROOT_PASSWORD;

const authPart = user && pass ? `${encodeURIComponent(user)}:${encodeURIComponent(pass)}@` : '';
const authSourcePart = user && pass ? '?authSource=admin' : '';

module.exports = {
  mongoProdURI: `mongodb://${authPart}todo-database:27017/todoapp${authSourcePart}`,
};