const bcrypt = require("bcrypt");
const { ObjectId } = require("mongodb");

const createUserInDB = async (db, data) => {
  let { username, email, password } = data;
  password = await bcrypt.hash(password, 10);
  const userExist = await db
    .collection("users")
    .find({ username: username }, { collation: { locale: "en", strength: 1 } })
    .toArray();
  if (!userExist.length) {
    const result = db
      .collection("users")
      .insertOne({ username, email, password, status: "active", loggedIn: new Date(), loggedOut: new Date() });
    return result;
  }

  return false;
};

const getUsersFromDB = async (db) => {
    return await db.collection("users").find({}).toArray()
}

const loginUserFromDB = async (db, data) => {
    let {username, password} = data
    const user = await db.collection("users").findOne({username: username}, {collation: { locale: "en", strength: 1}})
    const isMatch = await bcrypt.compare(password, user.password)
    if(isMatch) {
        await db.collection("users").updateOne({username: username}, {$set: {loggedIn: new Date().toLocaleString()}})
        return user
    }
}

const enableStatusFromDB = async (db, id) => {
    return await db.collection("users").updateOne({_id: new ObjectId(id)}, {$set: {status: "active"}})
}

const disableStatusFromDB = async (db, id) => {
    return await db.collection("users").updateOne({_id: new ObjectId(id)}, {$set: {status: "inactive"}})
}


const logoutUserFromDB = async(db, data) => {
    return await db.collection("users").updateOne({username: data.name}, {$set: {loggedOut: new Date().toLocaleString()}})
}


module.exports = { createUserInDB, getUsersFromDB, loginUserFromDB, enableStatusFromDB, disableStatusFromDB, logoutUserFromDB };
