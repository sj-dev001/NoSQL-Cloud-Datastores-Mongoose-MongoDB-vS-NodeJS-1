# NoSQL Cloud Datastores: Mongoose & MongoDB vs NodeJS

A Node.js project demonstrating MongoDB CRUD operations using Mongoose ODM.

## Features

- Create and save a person record
- Create multiple people at once
- Search by name, food, or ID
- Update documents (find-edit-save, findOneAndUpdate)
- Delete documents (single and bulk)
- Chain query helpers (sort, limit, select)

## Tech Stack

- Node.js
- MongoDB (Atlas)
- Mongoose ODM

## Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file based on the template:

```
MONGO_URI='your_mongodb_atlas_connection_string'
```

4. Run the script:

```bash
npm start
```

## Folder Structure

```
├── .env                  # Environment variables (MongoDB URI)
├── .gitignore
├── package.json
├── models/
│   └── Person.js         # Mongoose Person model
├── myapp.js              # Main application with CRUD operations
└── README.md
```

## API Functions

| Function | Description |
|----------|-------------|
| `createAndSavePerson` | Create and save a single person |
| `createManyPeople` | Create multiple people from an array |
| `findPeopleByName` | Find all people with a given name |
| `findOneByFood` | Find one person who likes a specific food |
| `findPersonById` | Find a person by their ID |
| `findEditThenSave` | Find, edit, and save a person |
| `findAndUpdate` | Find and update a person's age |
| `removeById` | Delete a person by ID |
| `removeManyPeople` | Delete all people named "Mary" |
| `queryChain` | Chain find, sort, limit, select queries |

## Person Schema

| Field | Type | Required |
|-------|------|----------|
| name | String | Yes |
| age | Number | No |
| favoriteFoods | [String] | No |
