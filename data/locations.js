const cities = [
  'Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Surat',
  'Pune', 'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal',
  'Visakhapatnam', 'Pimpri-Chinchwad', 'Patna', 'Vadodara', 'Ghaziabad', 'Ludhiana', 'Agra',
  'Nashik', 'Faridabad', 'Meerut', 'Rajkot', 'Kalyan-Dombivli', 'Vasai-Virar', 'Varanasi',
  'Srinagar', 'Aurangabad', 'Dhanbad', 'Amritsar', 'Navi Mumbai', 'Prayagraj', 'Ranchi',
  'Howrah', 'Coimbatore', 'Jabalpur', 'Gwalior', 'Vijayawada', 'Jodhpur', 'Madurai', 'Raipur',
  'Kota', 'Chandigarh', 'Guwahati', 'Solapur', 'Hubli-Dharwad',
];

const locations = cities.map((city) => ({
  city,
  slug: city.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
}));

const onlineLocations = locations.filter((location) => location.slug !== 'mumbai');

// Priority metros: these pages have extra in-depth content and are linked from the home page and footer.
const METRO_SLUGS = ['delhi', 'pune', 'jaipur', 'bengaluru', 'hyderabad', 'chennai', 'kolkata', 'ahmedabad'];
const metroLocations = METRO_SLUGS.map((slug) => locations.find((l) => l.slug === slug));

module.exports = { locations, onlineLocations, metroLocations };
