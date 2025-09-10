import Contacts from "./contacts.js";

import { program } from "commander";
program
  .option("-a, --action <type>", "choose action")
  .option("-i, --id <type>", "user id")
  .option("-n, --name <type>", "user name")
  .option("-e, --email <type>", "user email")
  .option("-p, --phone <type>", "user phone");

program.parse();

const options = program.opts();

// TODO: рефакторити
async function invokeAction({ action, id, name, email, phone }) {
  switch (action) {
    case "list":
      // ...
      const contacts = await Contacts.listContacts();
      console.table(contacts);
      break;

    case "get":
      // ... id
      const contactById = await Contacts.getContactById(id);
      console.table(contactById);
      break;

    case "add":
      // ... name email phone
      const createContact = await Contacts.addContact(name, email, phone);
      console.table(createContact);
      break;

    case "remove":
      // ... id
      const removedContact = await Contacts.removeContact(id);
      console.table(removedContact);
      break;

    default:
      console.warn("\x1B[31m Unknown action type!");
  }
}

invokeAction(options);
