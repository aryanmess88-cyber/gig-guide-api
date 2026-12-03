const Joi = require('joi');

// at least 10 characters with upper case, lower case, a number and a symbol
const strongPassword = Joi.string()
  .min(10)
  .pattern(/[A-Z]/, 'upper case')
  .pattern(/[a-z]/, 'lower case')
  .pattern(/[0-9]/, 'number')
  .pattern(/[^A-Za-z0-9]/, 'symbol')
  .messages({ 'string.pattern.name': 'password needs at least one {#name}' });

// messages without the quote marks Joi puts round field names
const plain = { errors: { wrap: { label: false } } };

const signup = Joi.object({
  email: Joi.string().email().required(),
  password: strongPassword.required()
}).prefs(plain);

const login = Joi.object({
  email: Joi.string().required(),
  password: Joi.string().required()
}).prefs(plain);

// PUT bodies: the full set of details that can be changed, all required
const concertChanges = Joi.object({
  title: Joi.string().trim().min(2).required(),
  startsAt: Joi.date().iso().required(),
  ticketPrice: Joi.number().min(0).required(),
  status: Joi.string().valid('on sale', 'sold out', 'postponed', 'cancelled').required()
}).prefs(plain);

const venueChanges = Joi.object({
  name: Joi.string().trim().min(2).required(),
  city: Joi.string().trim().min(2).required(),
  address: Joi.string().trim().required(),
  capacity: Joi.number().integer().min(1).required(),
  accessible: Joi.boolean().required()
}).prefs(plain);

module.exports = { signup, login, concertChanges, venueChanges };
