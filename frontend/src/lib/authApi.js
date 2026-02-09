import { ID } from "appwrite";
import { account, isAppwriteConfigured } from "./appwrite.js";
import { demoUser } from "./demoData.js";

export async function getCurrentUser() {
  if (!isAppwriteConfigured) return demoUser;
  try {
    return await account.get();
  } catch (error) {
    return null;
  }
}

export async function registerWithEmail({ name, email, password }) {
  if (!isAppwriteConfigured) return demoUser;
  const user = await account.create(ID.unique(), email, password, name);
  await account.createEmailPasswordSession(email, password);
  return user;
}

export async function loginWithEmail({ email, password }) {
  if (!isAppwriteConfigured) return demoUser;
  await account.createEmailPasswordSession(email, password);
  return getCurrentUser();
}

export async function logout() {
  if (!isAppwriteConfigured) return true;
  await account.deleteSession("current");
  return true;
}
