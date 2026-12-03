const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const Venue = require('../models/Venue');
const Performer = require('../models/Performer');
const Concert = require('../models/Concert');
const User = require('../models/User');
const rules = require('../validation/schemas');
const { jwtSecret, jwtLifetime } = require('../config');

const badId = (id) => !mongoose.isValidObjectId(id);
const anyCase = { locale: 'en', strength: 2 };

// ---------- users ----------

async function signup(req, res) {
  const { error, value } = rules.signup.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  const taken = await User.findOne({ email: value.email }).collation(anyCase);
  if (taken) return res.status(409).json({ message: 'Email is already registered' });

  const hash = await bcrypt.hash(value.password, 12);
  const user = await User.create({ email: value.email, password: hash });
  res.status(201).json({ message: 'User created', user: { _id: user._id, email: user.email } });
}

async function login(req, res) {
  const { error, value } = rules.login.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  const user = await User.findOne({ email: value.email }).collation(anyCase);
  const match = user && (await bcrypt.compare(value.password, user.password));
  if (!match) return res.status(401).json({ message: 'Authentication failed' });

  const token = jwt.sign({ sub: user._id, email: user.email }, jwtSecret, { expiresIn: jwtLifetime });
  res.json({ message: 'Authentication success', token });
}

// ---------- get many ----------

async function listVenues(req, res) {
  const venues = await Venue.find().sort('city name');
  res.json({ count: venues.length, venues });
}

async function listPerformers(req, res) {
  const performers = await Performer.find().sort('name');
  res.json({ count: performers.length, performers });
}

async function listConcerts(req, res) {
  const concerts = await Concert.find()
    .sort('startsAt')
    .populate('venue', 'name city')
    .populate('performers', 'name');
  res.json({ count: concerts.length, concerts });
}

// ---------- get one ----------

async function getVenue(req, res) {
  if (badId(req.params.id)) return res.status(400).json({ message: 'Invalid venue id' });
  const venue = await Venue.findById(req.params.id);
  if (!venue) return res.status(404).json({ message: 'Venue not found' });
  res.json(venue);
}

async function getPerformer(req, res) {
  if (badId(req.params.id)) return res.status(400).json({ message: 'Invalid performer id' });
  const performer = await Performer.findById(req.params.id);
  if (!performer) return res.status(404).json({ message: 'Performer not found' });
  res.json(performer);
}

async function getConcert(req, res) {
  if (badId(req.params.id)) return res.status(400).json({ message: 'Invalid concert id' });
  const concert = await Concert.findById(req.params.id).populate('venue').populate('performers');
  if (!concert) return res.status(404).json({ message: 'Concert not found' });
  res.json(concert);
}

// ---------- update ----------

async function updateConcert(req, res) {
  if (badId(req.params.id)) return res.status(400).json({ message: 'Invalid concert id' });
  const { error, value } = rules.concertChanges.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  const concert = await Concert.findByIdAndUpdate(req.params.id, value, { returnDocument: 'after', runValidators: true });
  if (!concert) return res.status(404).json({ message: 'Concert not found' });
  res.json({ message: 'Concert updated', concert });
}

async function updateVenue(req, res) {
  if (badId(req.params.id)) return res.status(400).json({ message: 'Invalid venue id' });
  const { error, value } = rules.venueChanges.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  const venue = await Venue.findByIdAndUpdate(req.params.id, value, { returnDocument: 'after', runValidators: true });
  if (!venue) return res.status(404).json({ message: 'Venue not found' });
  res.json({ message: 'Venue updated', venue });
}

// ---------- delete ----------

async function deleteConcert(req, res) {
  if (badId(req.params.id)) return res.status(400).json({ message: 'Invalid concert id' });
  const concert = await Concert.findByIdAndDelete(req.params.id);
  if (!concert) return res.status(404).json({ message: 'Concert not found' });
  res.json({ message: `Concert "${concert.title}" deleted` });
}

async function deletePerformer(req, res) {
  if (badId(req.params.id)) return res.status(400).json({ message: 'Invalid performer id' });
  const performer = await Performer.findByIdAndDelete(req.params.id);
  if (!performer) return res.status(404).json({ message: 'Performer not found' });

  // take the performer off any line-up they were part of
  await Concert.updateMany({ performers: performer._id }, { $pull: { performers: performer._id } });
  res.json({ message: `Performer "${performer.name}" deleted` });
}

module.exports = {
  signup,
  login,
  listVenues,
  listPerformers,
  listConcerts,
  getVenue,
  getPerformer,
  getConcert,
  updateConcert,
  updateVenue,
  deleteConcert,
  deletePerformer
};
