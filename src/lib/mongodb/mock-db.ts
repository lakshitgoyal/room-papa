import { MongoClient, ObjectId } from 'mongodb';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Doc = Record<string, any>;

declare global {
  var _mockMongoStore: Map<string, Doc[]> | undefined;
}

function getNestedValues(obj: Doc, path: string): unknown[] {
  const parts = path.split('.');
  let current: unknown[] = [obj];

  for (const part of parts) {
    const next: unknown[] = [];
    for (const item of current) {
      if (item === null || item === undefined) continue;
      if (Array.isArray(item)) {
        for (const el of item) {
          if (el && typeof el === 'object' && part in (el as Doc)) {
            const val = (el as Doc)[part];
            if (Array.isArray(val)) next.push(...val);
            else next.push(val);
          }
        }
      } else if (typeof item === 'object' && part in (item as Doc)) {
        const val = (item as Doc)[part];
        if (Array.isArray(val)) {
          next.push(val);
          next.push(...val);
        } else {
          next.push(val);
        }
      }
    }
    current = next;
    if (current.length === 0) break;
  }

  return current;
}

function getNestedSingleValue(obj: Doc, path: string): unknown {
  const parts = path.split('.');
  let current: unknown = obj;
  for (const part of parts) {
    if (current === null || current === undefined || typeof current !== 'object') {
      return undefined;
    }
    current = (current as Doc)[part];
  }
  return current;
}

function setNestedValue(obj: Doc, path: string, value: unknown): void {
  const parts = path.split('.');
  let current: Doc = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i];
    if (!current[part] || typeof current[part] !== 'object') {
      current[part] = {};
    }
    current = current[part] as Doc;
  }
  current[parts[parts.length - 1]] = value;
}

function normalizeId(val: unknown): unknown {
  if (val instanceof ObjectId) return val.toString();
  if (val && typeof val === 'object' && '_bsontype' in (val as Doc) && typeof (val as Doc).toString === 'function') {
    return (val as Doc).toString();
  }
  return val;
}

function compareValues(a: unknown, b: unknown): number {
  const na = a instanceof Date ? a.getTime() : a;
  const nb = b instanceof Date ? b.getTime() : b;
  if (na === nb) return 0;
  if (na === undefined || na === null) return -1;
  if (nb === undefined || nb === null) return 1;
  if (typeof na === 'number' && typeof nb === 'number') return na - nb;
  return String(na).localeCompare(String(nb));
}

function matchesCondition(values: unknown[], condition: unknown): boolean {
  if (condition instanceof RegExp) {
    return values.some((v) => typeof v === 'string' && condition.test(v));
  }

  if (condition && typeof condition === 'object' && !(condition instanceof ObjectId) && !(condition instanceof Date)) {
    const condObj = condition as Doc;
    const keys = Object.keys(condObj);
    const isOperatorObj = keys.some((k) => k.startsWith('$'));

    if (isOperatorObj) {
      if ('$regex' in condObj) {
        const regex =
          condObj.$regex instanceof RegExp
            ? condObj.$regex
            : new RegExp(String(condObj.$regex), condObj.$options || '');
        if (!values.some((v) => typeof v === 'string' && regex.test(v))) {
          return false;
        }
      }
      if ('$gte' in condObj) {
        const target = condObj.$gte;
        if (!values.some((v) => v !== undefined && v !== null && compareValues(v, target) >= 0)) {
          return false;
        }
      }
      if ('$lte' in condObj) {
        const target = condObj.$lte;
        if (!values.some((v) => v !== undefined && v !== null && compareValues(v, target) <= 0)) {
          return false;
        }
      }
      if ('$gt' in condObj) {
        const target = condObj.$gt;
        if (!values.some((v) => v !== undefined && v !== null && compareValues(v, target) > 0)) {
          return false;
        }
      }
      if ('$lt' in condObj) {
        const target = condObj.$lt;
        if (!values.some((v) => v !== undefined && v !== null && compareValues(v, target) < 0)) {
          return false;
        }
      }
      if ('$ne' in condObj) {
        const target = normalizeId(condObj.$ne);
        if (values.some((v) => normalizeId(v) === target)) {
          return false;
        }
      }
      if ('$in' in condObj && Array.isArray(condObj.$in)) {
        const targets = condObj.$in.map(normalizeId);
        if (!values.some((v) => targets.includes(normalizeId(v)))) {
          return false;
        }
      }
      if ('$all' in condObj && Array.isArray(condObj.$all)) {
        const arrayVal = values.find((v) => Array.isArray(v)) as unknown[] | undefined;
        if (!arrayVal) return false;
        const lowerArr = arrayVal.map((x) => String(x).toLowerCase());
        const allFound = condObj.$all.every((req) => lowerArr.includes(String(req).toLowerCase()));
        if (!allFound) return false;
      }
      if ('$elemMatch' in condObj) {
        const arrayVal = values.find((v) => Array.isArray(v)) as unknown[] | undefined;
        if (!arrayVal) return false;
        const elemCond = condObj.$elemMatch;
        const matched = arrayVal.some((el) => {
          if (el && typeof el === 'object' && elemCond && typeof elemCond === 'object' && !('$regex' in elemCond)) {
            return matchesFilter(el as Doc, elemCond as Doc);
          }
          return matchesCondition([el], elemCond);
        });
        if (!matched) return false;
      }
      return true;
    }

    // Nested filter object (e.g., query.bookingDetails = { checkIn: { $gte: ... } })
    return values.some((v) => v && typeof v === 'object' && matchesFilter(v as Doc, condObj));
  }

  const normCond = normalizeId(condition);
  return values.some((v) => {
    const nv = normalizeId(v);
    if (typeof nv === 'string' && typeof normCond === 'string') {
      return nv.toLowerCase() === normCond.toLowerCase() || nv === normCond;
    }
    return nv === normCond;
  });
}

function matchesFilter(doc: Doc, filter: Doc): boolean {
  if (!filter || Object.keys(filter).length === 0) return true;

  for (const [key, value] of Object.entries(filter)) {
    if (key === '$or' && Array.isArray(value)) {
      if (!value.some((sub) => matchesFilter(doc, sub as Doc))) return false;
      continue;
    }
    if (key === '$and' && Array.isArray(value)) {
      if (!value.every((sub) => matchesFilter(doc, sub as Doc))) return false;
      continue;
    }
    if (key === '$text' && value && typeof value === 'object' && '$search' in (value as Doc)) {
      const searchStr = String((value as Doc).$search).toLowerCase();
      if (!JSON.stringify(doc).toLowerCase().includes(searchStr)) return false;
      continue;
    }

    const values = getNestedValues(doc, key);
    if (!matchesCondition(values, value)) {
      return false;
    }
  }

  return true;
}

function sortDocs(docs: Doc[], sortSpec: Doc): Doc[] {
  const entries = Object.entries(sortSpec);
  if (entries.length === 0) return docs;

  return [...docs].sort((a, b) => {
    for (const [field, dir] of entries) {
      const order = dir === -1 || dir === 'desc' ? -1 : 1;
      const valA = getNestedSingleValue(a, field);
      const valB = getNestedSingleValue(b, field);
      const cmp = compareValues(valA, valB);
      if (cmp !== 0) return cmp * order;
    }
    return 0;
  });
}

function applyUpdate(doc: Doc, update: Doc): void {
  if (update.$set && typeof update.$set === 'object') {
    for (const [k, v] of Object.entries(update.$set)) {
      setNestedValue(doc, k, v);
    }
  }
  if (update.$inc && typeof update.$inc === 'object') {
    for (const [k, v] of Object.entries(update.$inc)) {
      const curr = Number(getNestedSingleValue(doc, k) || 0);
      setNestedValue(doc, k, curr + Number(v));
    }
  }
  if (update.$push && typeof update.$push === 'object') {
    for (const [k, v] of Object.entries(update.$push)) {
      const curr = getNestedSingleValue(doc, k);
      if (Array.isArray(curr)) {
        curr.push(v);
      } else {
        setNestedValue(doc, k, [v]);
      }
    }
  }
}

function buildSeedStore(): Map<string, Doc[]> {
  const store = new Map<string, Doc[]>();
  const now = new Date();

  const makeRoomPricing = (base: number, disc: number) => ({
    singleOccupancyAdultPrice: { noMeal: base, breakfastOnly: base + 500, allMeals: base + 1400 },
    discountedSingleOccupancyAdultPrice: { noMeal: disc, breakfastOnly: disc + 400, allMeals: disc + 1200 },
    doubleOccupancyAdultPrice: { noMeal: base + 800, breakfastOnly: base + 1400, allMeals: base + 2600 },
    discountedDoubleOccupancyAdultPrice: { noMeal: disc + 600, breakfastOnly: disc + 1100, allMeals: disc + 2200 },
    tripleOccupancyAdultPrice: { noMeal: base + 1600, breakfastOnly: base + 2400, allMeals: base + 3800 },
    discountedTripleOccupancyAdultPrice: { noMeal: disc + 1200, breakfastOnly: disc + 1900, allMeals: disc + 3200 },
    child5to12Price: { noMeal: 600, breakfastOnly: 900, allMeals: 1300 },
    discountedChild5to12Price: { noMeal: 500, breakfastOnly: 750, allMeals: 1100 },
  });

  const sampleProperties: Doc[] = [
    {
      _id: new ObjectId('67a000000000000000000001'),
      userId: 'demo_manager_1',
      title: 'Himalayan Pinewood Resort & Spa',
      description: 'Nestled among deodar forests overlooking the snow-capped peaks of Manali, Himalayan Pinewood Resort & Spa offers heated timber suites, a riverside café, and curated mountain excursions just minutes from Mall Road.',
      type: 'Resort',
      location: {
        address: 'Log Huts Area, Old Manali Road',
        city: 'Manali',
        state: 'Himachal Pradesh',
        country: 'India',
      },
      costing: { price: 6800, discountedPrice: 5200, currency: 'INR' },
      rooms: 18,
      propertyRating: 4.8,
      totalRating: 9.2,
      priority: 1,
      bannerImage: { url: '/images/unique1.avif', publicId: 'unique1', alt: 'Himalayan Pinewood Resort' },
      detailImages: [
        { url: '/images/property1.avif', publicId: 'property1', alt: 'Mountain Suite' },
        { url: '/images/weekend1.avif', publicId: 'weekend1', alt: 'Pine Terrace' },
        { url: '/images/popular1.avif', publicId: 'popular1', alt: 'Valley View' },
      ],
      amenities: ['wifi', 'parking', 'restaurant', 'heating', 'breakfastIncluded', 'roomService', 'spa', 'familyRooms'],
      facilities: ['wifi', 'parking', 'restaurant', 'heating', 'breakfastIncluded', 'roomService', 'spa'],
      meals: ['Breakfast', 'Dinner', 'Room Service'],
      popularFilters: ['Free Cancellation', 'Free Breakfast', 'Family Friendly'],
      reservationPolicy: ['Free Cancellation', 'Pay at Property'],
      offers: [{ value: 'Complimentary Himachali Welcome Tea & Bonfire Evening' }, { value: '15% off on Spa Treatments' }],
      funThingsToDo: ['Hiking', 'Local Tours'],
      houseRules: {
        checkInTime: '14:00',
        checkOutTime: '11:00',
        smokingAllowed: false,
        petsAllowed: true,
        partiesAllowed: false,
        additionalRules: [{ value: 'Valid government photo ID required at check-in.' }],
      },
      categoryRooms: [
        {
          id: 'cat-manali-1',
          title: 'Deluxe Valley View Room',
          bedConfiguration: '1 King Bed with Private Balcony',
          roomSize: '360 sq ft',
          qty: 6,
          currency: 'INR',
          pricingModel: 'perOccupancy',
          pricing: makeRoomPricing(6800, 5200),
          availability: [],
          unavailableDates: [],
          categoryImages: [{ url: '/images/property1.avif', publicId: 'property1', alt: 'Deluxe Room' }],
          roomSpecificAmenities: ['Balcony', 'Heating', 'Coffee Maker', 'TV'],
        },
        {
          id: 'cat-manali-2',
          title: 'Cedar Luxury Suite',
          bedConfiguration: '1 King Bed + Sofa Bed',
          roomSize: '540 sq ft',
          qty: 4,
          currency: 'INR',
          pricingModel: 'perOccupancy',
          pricing: makeRoomPricing(9200, 7400),
          availability: [],
          unavailableDates: [],
          categoryImages: [{ url: '/images/unique1.avif', publicId: 'unique1', alt: 'Cedar Suite' }],
          roomSpecificAmenities: ['Balcony', 'Bathtub', 'Mini Bar', 'Heating'],
        },
      ],
      review: [
        {
          userId: 'demo_customer_1',
          userName: 'Aarav Sharma',
          rating: 9.4,
          comment: 'Breathtaking snow views from the balcony and warm hospitality throughout our stay.',
          createdAt: new Date(Date.now() - 86400000 * 12),
        },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: new ObjectId('67a000000000000000000002'),
      userId: 'demo_manager_1',
      title: 'Casa Azure Beachfront Villa',
      description: 'Sun-drenched Portuguese-style villa steps from Candolim Beach featuring a private plunge pool, tropical courtyard garden, and dedicated chef service for effortless coastal getaways.',
      type: 'Villa',
      location: {
        address: 'Fort Aguada Road, Candolim',
        city: 'Goa',
        state: 'Goa',
        country: 'India',
      },
      costing: { price: 11500, discountedPrice: 8900, currency: 'INR' },
      rooms: 8,
      propertyRating: 4.9,
      totalRating: 9.5,
      priority: 2,
      bannerImage: { url: '/images/unique2.avif', publicId: 'unique2', alt: 'Casa Azure Goa' },
      detailImages: [
        { url: '/images/property2.avif', publicId: 'property2', alt: 'Poolside Deck' },
        { url: '/images/weekend2.avif', publicId: 'weekend2', alt: 'Villa Bedroom' },
        { url: '/images/popular2.avif', publicId: 'popular2', alt: 'Sunset Lounge' },
      ],
      amenities: ['wifi', 'pool', 'airConditioning', 'beach', 'kitchen', 'parking', 'bbq', 'petFriendly'],
      facilities: ['wifi', 'pool', 'airConditioning', 'beach', 'kitchen', 'parking', 'bbq'],
      meals: ['Breakfast', 'All-Inclusive'],
      popularFilters: ['Pool', 'Ocean View', 'Pet Friendly', 'Free Cancellation'],
      reservationPolicy: ['Free Cancellation', 'Flexible'],
      offers: [{ value: 'Free Airport Transfer on 3+ Night Stays' }],
      funThingsToDo: ['Beach', 'Water Sports', 'Nightlife'],
      houseRules: {
        checkInTime: '15:00',
        checkOutTime: '11:00',
        smokingAllowed: false,
        petsAllowed: true,
        partiesAllowed: true,
        additionalRules: [{ value: 'Pool hours are 7:00 AM to 10:00 PM.' }],
      },
      categoryRooms: [
        {
          id: 'cat-goa-1',
          title: 'Ocean Breeze Pool Suite',
          bedConfiguration: '1 King Bed',
          roomSize: '480 sq ft',
          qty: 4,
          currency: 'INR',
          pricingModel: 'perOccupancy',
          pricing: makeRoomPricing(11500, 8900),
          availability: [],
          unavailableDates: [],
          categoryImages: [{ url: '/images/property2.avif', publicId: 'property2', alt: 'Pool Suite' }],
          roomSpecificAmenities: ['Air Conditioning', 'Balcony', 'Mini Bar', 'Safe'],
        },
      ],
      review: [
        {
          userId: 'demo_customer_2',
          userName: 'Meera Nair',
          rating: 9.5,
          comment: 'Spotless villa, gorgeous pool, and just a 2-minute stroll to the beach.',
          createdAt: new Date(Date.now() - 86400000 * 7),
        },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: new ObjectId('67a000000000000000000003'),
      userId: 'demo_manager_1',
      title: 'Royal Haveli Heritage Hotel',
      description: 'Restored 19th-century sandstone haveli in the Pink City with carved jharokha balconies, rooftop dining facing Nahargarh Fort, and traditional folk music evenings.',
      type: 'Hotel',
      location: {
        address: 'Bani Park, Near City Palace',
        city: 'Jaipur',
        state: 'Rajasthan',
        country: 'India',
      },
      costing: { price: 5900, discountedPrice: 4450, currency: 'INR' },
      rooms: 24,
      propertyRating: 4.6,
      totalRating: 8.9,
      priority: 3,
      bannerImage: { url: '/images/unique3.avif', publicId: 'unique3', alt: 'Royal Haveli Jaipur' },
      detailImages: [
        { url: '/images/property3.avif', publicId: 'property3', alt: 'Heritage Suite' },
        { url: '/images/weekend3.avif', publicId: 'weekend3', alt: 'Courtyard Dining' },
        { url: '/images/popular3.avif', publicId: 'popular3', alt: 'Fort View Rooftop' },
      ],
      amenities: ['wifi', 'pool', 'restaurant', 'airConditioning', 'parking', 'breakfastIncluded', 'airportShuttle'],
      facilities: ['wifi', 'pool', 'restaurant', 'airConditioning', 'parking', 'breakfastIncluded'],
      meals: ['Breakfast', 'Dinner', 'Buffet'],
      popularFilters: ['Free Breakfast', 'Pool', 'Free Cancellation', 'Family Friendly'],
      reservationPolicy: ['Free Cancellation', 'Pay at Property'],
      offers: [{ value: 'Complimentary Heritage Walking Tour' }],
      funThingsToDo: ['Museums', 'Shopping', 'Local Tours'],
      houseRules: {
        checkInTime: '13:00',
        checkOutTime: '11:00',
        smokingAllowed: false,
        petsAllowed: false,
        partiesAllowed: false,
        additionalRules: [{ value: 'Quiet hours after 10:30 PM in the courtyard.' }],
      },
      categoryRooms: [
        {
          id: 'cat-jaipur-1',
          title: 'Maharaja Heritage Chamber',
          bedConfiguration: '1 Four-Poster King Bed',
          roomSize: '410 sq ft',
          qty: 8,
          currency: 'INR',
          pricingModel: 'perOccupancy',
          pricing: makeRoomPricing(5900, 4450),
          availability: [],
          unavailableDates: [],
          categoryImages: [{ url: '/images/property3.avif', publicId: 'property3', alt: 'Heritage Room' }],
          roomSpecificAmenities: ['Air Conditioning', 'TV', 'Coffee Maker', 'Desk'],
        },
      ],
      review: [
        {
          userId: 'demo_customer_3',
          userName: 'Rohan Kulkarni',
          rating: 8.9,
          comment: 'Authentic Rajasthani charm with modern comforts and incredible rooftop dinner.',
          createdAt: new Date(Date.now() - 86400000 * 19),
        },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: new ObjectId('67a000000000000000000004'),
      userId: 'demo_manager_1',
      title: 'Jibhi Whispering Cedar Treehouse',
      description: 'Handcrafted cedarwood treehouse tucked beside a glacial stream in Tirthan Valley. Wake up to birdsong, enjoy organic Himachali meals, and explore hidden waterfalls.',
      type: 'Cottage',
      location: {
        address: 'Waterfall Trail, Jibhi Valley',
        city: 'Jibhi',
        state: 'Himachal Pradesh',
        country: 'India',
      },
      costing: { price: 4800, discountedPrice: 3650, currency: 'INR' },
      rooms: 6,
      propertyRating: 4.9,
      totalRating: 9.4,
      priority: 4,
      bannerImage: { url: '/images/unique4.avif', publicId: 'unique4', alt: 'Jibhi Cedar Treehouse' },
      detailImages: [
        { url: '/images/property4.avif', publicId: 'property4', alt: 'Timber Loft' },
        { url: '/images/popular4.avif', publicId: 'popular4', alt: 'Forest Stream' },
      ],
      amenities: ['wifi', 'parking', 'heating', 'breakfastIncluded', 'petFriendly', 'workspace'],
      facilities: ['wifi', 'parking', 'heating', 'breakfastIncluded', 'workspace'],
      meals: ['Breakfast', 'Dinner'],
      popularFilters: ['Pet Friendly', 'Free Breakfast', 'Free Cancellation'],
      reservationPolicy: ['Free Cancellation', 'Flexible'],
      offers: [{ value: 'Guided Waterfall Hike Included' }],
      funThingsToDo: ['Hiking', 'Local Tours'],
      houseRules: {
        checkInTime: '13:00',
        checkOutTime: '10:30',
        smokingAllowed: false,
        petsAllowed: true,
        partiesAllowed: false,
        additionalRules: [{ value: 'Eco-friendly stay: please minimize single-use plastics.' }],
      },
      categoryRooms: [
        {
          id: 'cat-jibhi-1',
          title: 'Canopy Loft Treehouse',
          bedConfiguration: '1 Queen Bed + Attic Loft',
          roomSize: '320 sq ft',
          qty: 3,
          currency: 'INR',
          pricingModel: 'perOccupancy',
          pricing: makeRoomPricing(4800, 3650),
          availability: [],
          unavailableDates: [],
          categoryImages: [{ url: '/images/property4.avif', publicId: 'property4', alt: 'Treehouse Interior' }],
          roomSpecificAmenities: ['Balcony', 'Heating', 'Coffee Maker', 'Desk'],
        },
      ],
      review: [
        {
          userId: 'demo_customer_4',
          userName: 'Ananya Verma',
          rating: 9.4,
          comment: 'Magical forest retreat with cozy interiors and super-fast Wi-Fi for remote work.',
          createdAt: new Date(Date.now() - 86400000 * 4),
        },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: new ObjectId('67a000000000000000000005'),
      userId: 'demo_manager_1',
      title: 'Backwater Mist Heritage Homestay',
      description: 'Serene waterfront homestay on Vembanad Lake offering private canoe rides, authentic Kerala sadhya breakfasts, and shaded veranda hammocks.',
      type: 'Homestay',
      location: {
        address: 'Kumarakom Lakefront Road',
        city: 'Alleppey',
        state: 'Kerala',
        country: 'India',
      },
      costing: { price: 5200, discountedPrice: 3999, currency: 'INR' },
      rooms: 5,
      propertyRating: 4.7,
      totalRating: 9.1,
      priority: 5,
      bannerImage: { url: '/images/explore1.avif', publicId: 'explore1', alt: 'Kerala Backwaters Homestay' },
      detailImages: [
        { url: '/images/explore2.avif', publicId: 'explore2', alt: 'Lake View Veranda' },
        { url: '/images/explore3.avif', publicId: 'explore3', alt: 'Tropical Garden' },
      ],
      amenities: ['wifi', 'airConditioning', 'breakfastIncluded', 'parking', 'familyRooms', 'kitchen'],
      facilities: ['wifi', 'airConditioning', 'breakfastIncluded', 'parking', 'familyRooms'],
      meals: ['Breakfast', 'Lunch', 'Dinner'],
      popularFilters: ['Free Breakfast', 'Family Friendly', 'Free Cancellation'],
      reservationPolicy: ['Free Cancellation', 'Pay at Property'],
      offers: [{ value: 'Complimentary Sunset Shikara Cruise' }],
      funThingsToDo: ['Local Tours', 'Water Sports'],
      houseRules: {
        checkInTime: '12:00',
        checkOutTime: '11:00',
        smokingAllowed: false,
        petsAllowed: false,
        partiesAllowed: false,
        additionalRules: [],
      },
      categoryRooms: [
        {
          id: 'cat-kerala-1',
          title: 'Lakefront Veranda Room',
          bedConfiguration: '1 King Bed',
          roomSize: '380 sq ft',
          qty: 5,
          currency: 'INR',
          pricingModel: 'perOccupancy',
          pricing: makeRoomPricing(5200, 3999),
          availability: [],
          unavailableDates: [],
          categoryImages: [{ url: '/images/explore1.avif', publicId: 'explore1', alt: 'Lakefront Room' }],
          roomSpecificAmenities: ['Air Conditioning', 'Balcony', 'Coffee Maker'],
        },
      ],
      review: [
        {
          userId: 'demo_customer_5',
          userName: 'Vikram Menon',
          rating: 9.1,
          comment: 'Unforgettable sunrise over the backwaters and home-cooked appam & stew.',
          createdAt: new Date(Date.now() - 86400000 * 9),
        },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: new ObjectId('67a000000000000000000006'),
      userId: 'demo_manager_1',
      title: 'The Marine Drive Skyline Hotel',
      description: 'Contemporary luxury business & leisure hotel in South Mumbai with rooftop infinity pool, panoramic Arabian Sea views, and fine dining.',
      type: 'Hotel',
      location: {
        address: 'Netaji Subhash Chandra Road, Marine Drive',
        city: 'Mumbai',
        state: 'Maharashtra',
        country: 'India',
      },
      costing: { price: 9800, discountedPrice: 7850, currency: 'INR' },
      rooms: 40,
      propertyRating: 4.8,
      totalRating: 9.0,
      priority: 6,
      bannerImage: { url: '/images/explore4.avif', publicId: 'explore4', alt: 'Mumbai Skyline Hotel' },
      detailImages: [
        { url: '/images/explore5.avif', publicId: 'explore5', alt: 'Executive Suite' },
        { url: '/images/explore6.avif', publicId: 'explore6', alt: 'Rooftop Pool' },
      ],
      amenities: ['wifi', 'pool', 'gym', 'restaurant', 'airConditioning', 'barLounge', 'airportShuttle', 'workspace', 'conferenceRoom'],
      facilities: ['wifi', 'pool', 'gym', 'restaurant', 'airConditioning', 'barLounge', 'airportShuttle'],
      meals: ['Breakfast', 'Lunch', 'Dinner', 'Room Service'],
      popularFilters: ['Ocean View', 'Pool', 'Business Facilities', 'Free Cancellation'],
      reservationPolicy: ['Free Cancellation', 'Pay Now'],
      offers: [{ value: 'Late Checkout till 2 PM for Business Travelers' }],
      funThingsToDo: ['Shopping', 'Nightlife', 'Museums'],
      houseRules: {
        checkInTime: '14:00',
        checkOutTime: '12:00',
        smokingAllowed: false,
        petsAllowed: false,
        partiesAllowed: false,
        additionalRules: [],
      },
      categoryRooms: [
        {
          id: 'cat-mumbai-1',
          title: 'Sea View Executive Room',
          bedConfiguration: '1 King Bed',
          roomSize: '420 sq ft',
          qty: 12,
          currency: 'INR',
          pricingModel: 'perOccupancy',
          pricing: makeRoomPricing(9800, 7850),
          availability: [],
          unavailableDates: [],
          categoryImages: [{ url: '/images/explore4.avif', publicId: 'explore4', alt: 'Sea View Room' }],
          roomSpecificAmenities: ['Air Conditioning', 'TV', 'Mini Bar', 'Safe', 'Desk'],
        },
      ],
      review: [],
      createdAt: now,
      updatedAt: now,
    },
  ];

  const sampleUsers: Doc[] = [
    {
      _id: new ObjectId('67b000000000000000000001'),
      clerkId: 'demo_customer_1',
      role: 'customer',
      email: 'customer@roompapa.com',
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: new ObjectId('67b000000000000000000002'),
      clerkId: 'demo_manager_1',
      role: 'manager',
      status: 'approved',
      email: 'manager@roompapa.com',
      managerDetails: {
        name: 'Rajeshwari Hospitality',
        contactNumber: '+91 9876543210',
        address: 'Manali, Himachal Pradesh',
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: new ObjectId('67b000000000000000000003'),
      clerkId: 'demo_admin_1',
      role: 'admin',
      email: 'admin@roompapa.com',
      createdAt: now,
      updatedAt: now,
    },
  ];

  const sampleTrips: Doc[] = [
    {
      _id: new ObjectId('67c000000000000000000001'),
      userId: 'demo_manager_1',
      title: 'Manali & Solang Valley 5-Day Mountain Escape',
      description: 'Curated Himalayan trip with boutique stays, Rohtang Pass excursion, Old Manali cafe hopping, and private cab transfers.',
      type: 'Domestic',
      destination: { city: 'Manali', state: 'Himachal Pradesh', country: 'India' },
      costing: { price: 18500, discountedPrice: 14999, currency: 'INR' },
      daysCount: 5,
      pickupService: true,
      activities: ['Sightseeing', 'Paragliding', 'Bonfire Night', 'River Rafting'],
      bannerImage: { url: '/images/quick1.avif', publicId: 'quick1', alt: 'Manali Trip' },
      totalRating: 9.2,
      review: [],
      hotels: [],
      createdAt: now,
      updatedAt: now,
    },
  ];

  store.set('properties', sampleProperties);
  store.set('users', sampleUsers);
  store.set('trips', sampleTrips);
  store.set('travellings', []);
  store.set('bookings', []);

  return store;
}

function getStore(): Map<string, Doc[]> {
  if (!global._mockMongoStore) {
    global._mockMongoStore = buildSeedStore();
  }
  return global._mockMongoStore;
}

function createMockCollection(name: string) {
  const getDocs = (): Doc[] => {
    const store = getStore();
    if (!store.has(name)) {
      store.set(name, []);
    }
    return store.get(name)!;
  };

  return {
    find(filter: Doc = {}) {
      let sortSpec: Doc | null = null;
      let limitVal: number | null = null;
      let skipVal = 0;

      const cursor = {
        sort(spec: Doc) {
          sortSpec = spec;
          return cursor;
        },
        limit(n: number) {
          limitVal = n;
          return cursor;
        },
        skip(n: number) {
          skipVal = n;
          return cursor;
        },
        async toArray() {
          let result = getDocs().filter((d) => matchesFilter(d, filter));
          if (sortSpec) {
            result = sortDocs(result, sortSpec);
          }
          if (skipVal > 0) {
            result = result.slice(skipVal);
          }
          if (limitVal !== null) {
            result = result.slice(0, limitVal);
          }
          return result;
        },
      };
      return cursor;
    },

    async findOne(filter: Doc = {}) {
      return getDocs().find((d) => matchesFilter(d, filter)) ?? null;
    },

    async insertOne(doc: Doc) {
      const insertedId = doc._id ? doc._id : new ObjectId();
      const newDoc = { ...doc, _id: insertedId };
      getDocs().push(newDoc);
      return { acknowledged: true, insertedId };
    },

    async updateOne(filter: Doc, update: Doc, options?: { upsert?: boolean }) {
      const docs = getDocs();
      const idx = docs.findIndex((d) => matchesFilter(d, filter));
      if (idx >= 0) {
        applyUpdate(docs[idx], update);
        return { acknowledged: true, matchedCount: 1, modifiedCount: 1, upsertedCount: 0 };
      }
      if (options?.upsert) {
        const newDoc: Doc = { _id: new ObjectId() };
        for (const [k, v] of Object.entries(filter)) {
          if (!k.startsWith('$')) setNestedValue(newDoc, k, v);
        }
        if (update.$setOnInsert && typeof update.$setOnInsert === 'object') {
          for (const [k, v] of Object.entries(update.$setOnInsert)) {
            setNestedValue(newDoc, k, v);
          }
        }
        applyUpdate(newDoc, update);
        docs.push(newDoc);
        return { acknowledged: true, matchedCount: 0, modifiedCount: 0, upsertedCount: 1, upsertedId: newDoc._id };
      }
      return { acknowledged: true, matchedCount: 0, modifiedCount: 0, upsertedCount: 0 };
    },

    async updateMany(filter: Doc, update: Doc) {
      const docs = getDocs();
      let modifiedCount = 0;
      for (const d of docs) {
        if (matchesFilter(d, filter)) {
          applyUpdate(d, update);
          modifiedCount++;
        }
      }
      return { acknowledged: true, matchedCount: modifiedCount, modifiedCount, upsertedCount: 0 };
    },

    async findOneAndUpdate(filter: Doc, update: Doc, options?: { returnDocument?: 'before' | 'after' }) {
      const docs = getDocs();
      const idx = docs.findIndex((d) => matchesFilter(d, filter));
      if (idx < 0) return null;
      const before = { ...docs[idx] };
      applyUpdate(docs[idx], update);
      return options?.returnDocument === 'before' ? before : docs[idx];
    },

    async deleteOne(filter: Doc) {
      const docs = getDocs();
      const idx = docs.findIndex((d) => matchesFilter(d, filter));
      if (idx >= 0) {
        docs.splice(idx, 1);
        return { acknowledged: true, deletedCount: 1 };
      }
      return { acknowledged: true, deletedCount: 0 };
    },

    async countDocuments(filter: Doc = {}) {
      return getDocs().filter((d) => matchesFilter(d, filter)).length;
    },

    aggregate(pipeline: Doc[] = []) {
      return {
        async toArray() {
          let current = getDocs().map((d) => ({ ...d }));
          for (const stage of pipeline) {
            if (stage.$match) {
              current = current.filter((d) => matchesFilter(d, stage.$match as Doc));
            } else if (stage.$addFields) {
              const fields = stage.$addFields as Doc;
              current = current.map((d) => {
                const copy = { ...d };
                for (const [field, expr] of Object.entries(fields)) {
                  if (expr && typeof expr === 'object' && '$ifNull' in (expr as Doc)) {
                    const [refPath, fallback] = (expr as Doc).$ifNull as [string, unknown];
                    const cleanPath = refPath.startsWith('$') ? refPath.slice(1) : refPath;
                    const val = getNestedSingleValue(copy, cleanPath);
                    copy[field] = val !== undefined && val !== null ? val : fallback;
                  } else {
                    copy[field] = expr;
                  }
                }
                return copy;
              });
            } else if (stage.$sort) {
              current = sortDocs(current, stage.$sort as Doc);
            } else if (typeof stage.$skip === 'number') {
              current = current.slice(stage.$skip);
            } else if (typeof stage.$limit === 'number') {
              current = current.slice(0, stage.$limit);
            }
          }
          return current;
        },
      };
    },
  };
}

export function createMockMongoClient(): MongoClient {
  const mockDb = {
    collection: (name: string) => createMockCollection(name),
  };

  return {
    db: () => mockDb,
  } as unknown as MongoClient;
}
