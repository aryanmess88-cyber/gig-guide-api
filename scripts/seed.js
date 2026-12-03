// Loads sample venues, performers and concerts into the gigguide database.
// npm run seed              -> replaces the gig data, keeps users
// npm run seed -- --users   -> also empties the users collection
const mongoose = require('mongoose');
const connectDb = require('../src/db');
const Venue = require('../src/models/Venue');
const Performer = require('../src/models/Performer');
const Concert = require('../src/models/Concert');
const User = require('../src/models/User');

const venues = [
  { name: 'Spark Arena', city: 'Auckland', address: '42-80 Mahuhu Crescent', capacity: 12000 },
  { name: 'Powerstation', city: 'Auckland', address: '33 Mount Eden Road', capacity: 1000 },
  { name: 'San Fran', city: 'Wellington', address: '171 Cuba Street', capacity: 500 },
  { name: 'Isaac Theatre Royal', city: 'Christchurch', address: '145 Gloucester Street', capacity: 1290, accessible: false },
  { name: 'Hamilton Gardens Pavilion', city: 'Hamilton', address: 'Cobham Drive', capacity: 2200 }
];

const performers = [
  { name: 'Fat Freddy\'s Drop', genre: 'Dub / soul', hometown: 'Wellington', members: 7 },
  { name: 'Benee', genre: 'Indie pop', hometown: 'Auckland' },
  { name: 'Bipul Chettri', genre: 'Nepali folk', hometown: 'Kalimpong', members: 5 },
  { name: 'Kutumba', genre: 'Nepali instrumental folk', hometown: 'Kathmandu', members: 6 },
  { name: 'The Beths', genre: 'Indie rock', hometown: 'Auckland', members: 4 },
  { name: 'Sajjan Raj Vaidya', genre: 'Acoustic pop', hometown: 'Kathmandu' },
  { name: 'Teeks', genre: 'Soul', hometown: 'Whangarei' }
];

async function run() {
  await connectDb();

  await Promise.all([Venue.deleteMany(), Performer.deleteMany(), Concert.deleteMany()]);
  if (process.argv.includes('--users')) {
    await User.collection.drop().catch(() => {});
    await User.syncIndexes();
    console.log('users collection emptied');
  }

  const v = await Venue.insertMany(venues);
  const p = await Performer.insertMany(performers);
  const byName = (list, name) => list.find((x) => x.name === name)._id;

  await Concert.insertMany([
    {
      title: 'Summer Dub Session',
      venue: byName(v, 'Spark Arena'),
      performers: [byName(p, 'Fat Freddy\'s Drop'), byName(p, 'Teeks')],
      startsAt: '2027-02-13T19:30:00+13:00',
      ticketPrice: 89.5
    },
    {
      title: 'Himalayan Strings Live',
      venue: byName(v, 'Powerstation'),
      performers: [byName(p, 'Bipul Chettri'), byName(p, 'Kutumba')],
      startsAt: '2027-03-06T20:00:00+13:00',
      ticketPrice: 65
    },
    {
      title: 'Cuba Street Indie Night',
      venue: byName(v, 'San Fran'),
      performers: [byName(p, 'The Beths')],
      startsAt: '2027-03-19T20:30:00+13:00',
      ticketPrice: 45,
      status: 'sold out'
    },
    {
      title: 'Benee in the Garden City',
      venue: byName(v, 'Isaac Theatre Royal'),
      performers: [byName(p, 'Benee')],
      startsAt: '2027-04-10T19:00:00+12:00',
      ticketPrice: 79
    },
    {
      title: 'Sajjan Raj Vaidya NZ Tour',
      venue: byName(v, 'Hamilton Gardens Pavilion'),
      performers: [byName(p, 'Sajjan Raj Vaidya')],
      startsAt: '2027-05-01T18:30:00+12:00',
      ticketPrice: 55
    },
    {
      title: 'Teeks Unplugged',
      venue: byName(v, 'San Fran'),
      performers: [byName(p, 'Teeks')],
      startsAt: '2027-05-22T20:00:00+12:00',
      ticketPrice: 49,
      status: 'postponed'
    }
  ]);

  console.log(`seeded ${v.length} venues, ${p.length} performers and 6 concerts`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
