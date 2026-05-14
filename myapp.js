// Import and configure dotenv to load environment variables from .env file
require('dotenv').config();

// Import mongoose
const mongoose = require('mongoose');

// Import the Person model
const Person = require('./models/Person');

// Connect to MongoDB using the URI stored in the .env file
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// -----------------------------------------------------
// 1. Create and Save a Record of a Model
// -----------------------------------------------------
const createAndSavePerson = (done) => {
  const person = new Person({
    name: 'John Doe',
    age: 25,
    favoriteFoods: ['pizza', 'pasta']
  });

  person.save((err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// -----------------------------------------------------
// 2. Create Many Records with model.create()
// -----------------------------------------------------
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// -----------------------------------------------------
// 3. Use model.find() to Search Your Database
// -----------------------------------------------------
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// -----------------------------------------------------
// 4. Use model.findOne() to Return a Single Matching Document
// -----------------------------------------------------
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// -----------------------------------------------------
// 5. Use model.findById() to Search Your Database By _id
// -----------------------------------------------------
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// -----------------------------------------------------
// 6. Perform Classic Updates by Running Find, Edit, then Save
// -----------------------------------------------------
const findEditThenSave = (personId, done) => {
  const foodToAdd = 'hamburger';

  Person.findById(personId, (err, person) => {
    if (err) return done(err);

    person.favoriteFoods.push(foodToAdd);

    person.save((err, updatedPerson) => {
      if (err) return done(err);
      done(null, updatedPerson);
    });
  });
};

// -----------------------------------------------------
// 7. Perform New Updates on a Document Using model.findOneAndUpdate()
// -----------------------------------------------------
const findAndUpdate = (personName, done) => {
  const ageToSet = 20;

  Person.findOneAndUpdate(
    { name: personName },
    { age: ageToSet },
    { new: true },
    (err, updatedDoc) => {
      if (err) return done(err);
      done(null, updatedDoc);
    }
  );
};

// -----------------------------------------------------
// 8. Delete One Document Using model.findByIdAndRemove
// -----------------------------------------------------
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, removedDoc) => {
    if (err) return done(err);
    done(null, removedDoc);
  });
};

// -----------------------------------------------------
// 9. MongoDB and Mongoose - Delete Many Documents with model.remove()
// -----------------------------------------------------
const removeManyPeople = (done) => {
  Person.remove({ name: 'Mary' }, (err, result) => {
    if (err) return done(err);
    done(null, result);
  });
};

// -----------------------------------------------------
// 10. Chain Search Query Helpers to Narrow Search Results
// -----------------------------------------------------
const queryChain = (done) => {
  Person.find({ favoriteFoods: 'burritos' })
    .sort('name')
    .limit(2)
    .select('-age')
    .exec((err, data) => {
      if (err) return done(err);
      done(null, data);
    });
};

// Export all functions for testing
exports.createAndSavePerson = createAndSavePerson;
exports.createManyPeople = createManyPeople;
exports.findPeopleByName = findPeopleByName;
exports.findOneByFood = findOneByFood;
exports.findPersonById = findPersonById;
exports.findEditThenSave = findEditThenSave;
exports.findAndUpdate = findAndUpdate;
exports.removeById = removeById;
exports.removeManyPeople = removeManyPeople;
exports.queryChain = queryChain;
